/**
 * NASAB / Royal Roots — Auth System
 *
 * Flow:
 *  1. Enter phone number
 *  2. Verify OTP via Saudi SMS gateway (Unifonic / Taqnyat)
 *  3. Nafath identity verification (optional — required for Patriarch role)
 *  4. Select family branch / tenant
 *  5. Admin approval (Patriarch approves new members)
 *  6. NASAB AI Welcome Tour
 */

/* ── SMS Gateway (Unifonic) ──────────────────────────────────────────────── */
const SMS_GATEWAY_URL = process.env.UNIFONIC_API_URL ?? 'https://api.unifonic.com/rest';
const SMS_APP_SID     = process.env.UNIFONIC_APP_SID!;
const OTP_EXPIRY_SECS = 300; // 5 minutes
const OTP_MAX_ATTEMPTS = 5;
const otpStore = new Map<string, { code: string; expiresAt: number; attempts?: number }>();

export async function sendOTP(phone: string): Promise<{ sent: boolean; otpRef: string }> {
  // Generate 6-digit code
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf); // cryptographically secure, unlike Math.random()
  const code = String(100000 + (buf[0] % 900000));
  const ref   = crypto.randomUUID();

  // NOTE: in-memory store is for development only — use Redis/DB in production.
  otpStore.set(`${phone}:${ref}`, { code, expiresAt: Date.now() + OTP_EXPIRY_SECS * 1000 });

  const res = await fetch(`${SMS_GATEWAY_URL}/Messages/Send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      AppSid: SMS_APP_SID,
      Recipient: phone,
      Body: `رمز التحقق لمنصة النسب: ${code} — صالح لمدة ${OTP_EXPIRY_SECS / 60} دقائق`,
      SenderID: 'NASAB',
    }),
  });

  if (!res.ok) throw new Error('SMS send failed');
  return { sent: true, otpRef: ref };
}

export async function verifyOTP(phone: string, code: string, ref: string): Promise<boolean> {
  // Fail closed: unknown, expired or over-attempted codes never verify.
  const key = `${phone}:${ref}`;
  const entry = otpStore.get(key);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) { otpStore.delete(key); return false; }
  entry.attempts = (entry.attempts ?? 0) + 1;
  if (entry.attempts > OTP_MAX_ATTEMPTS) { otpStore.delete(key); return false; }
  if (entry.code !== code) return false;
  otpStore.delete(key); // single use
  return true;
}

/* ── Nafath Integration ──────────────────────────────────────────────────── */
// Nafath = Saudi National Single Sign-On (https://naf.gov.sa)
// Oauth2-based; exchange user's Nafath session for their verified NationalID

export async function initiateNafathLogin(): Promise<string> {
  // Returns the Nafath authorization URL to redirect the user to
  const params = new URLSearchParams({
    client_id: process.env.NAFATH_CLIENT_ID!,
    redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/nafath/callback`,
    response_type: 'code',
    scope: 'openid profile national_id',
    state: crypto.randomUUID(),
  });
  return `https://naf.gov.sa/auth?${params}`;
}

export async function exchangeNafathCode(code: string): Promise<{ nationalId: string; name: string; verified: boolean }> {
  // Exchange auth code for tokens, decode id_token to get nationalId
  const res = await fetch('https://naf.gov.sa/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      client_id: process.env.NAFATH_CLIENT_ID!,
      client_secret: process.env.NAFATH_CLIENT_SECRET!,
      redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/nafath/callback`,
    }),
  });
  const data = await res.json();
  // TODO: decode data.id_token JWT, extract claims
  return { nationalId: data.national_id, name: data.name, verified: true };
}

/* ── JWT Session ─────────────────────────────────────────────────────────── */
export interface SessionPayload {
  userId: string;
  tenantId: string;
  role: 'patriarch' | 'chronicler' | 'member';
  planTier: 1 | 2 | 3;
  nafathVerified: boolean;
  iat: number;
  exp: number;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET is missing or too short (min 32 chars)');
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(payload: Omit<SessionPayload, 'iat' | 'exp'>): Promise<string> {
  const { SignJWT } = await import('jose');
  const secret = getJwtSecret();
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);
}

export async function verifySession(token: string): Promise<SessionPayload> {
  const { jwtVerify } = await import('jose');
  const secret = getJwtSecret();
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as SessionPayload;
}
