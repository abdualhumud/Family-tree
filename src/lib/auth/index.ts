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

export async function sendOTP(phone: string): Promise<{ sent: boolean; otpRef: string }> {
  // Generate 6-digit code
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const ref   = crypto.randomUUID(); // store in Redis / DB against phone+ref

  // TODO: store { phone, code, ref, expiresAt: Date.now() + OTP_EXPIRY_SECS * 1000 } in Redis

  const res = await fetch(`${SMS_GATEWAY_URL}/Messages/Send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      AppSid: SMS_APP_SID,
      Recipient: phone,
      Body: `رمز التحقق لمنصة النسب: ${code} — صالح لمدة 5 دقائق`,
      SenderID: 'NASAB',
    }),
  });

  if (!res.ok) throw new Error('SMS send failed');
  return { sent: true, otpRef: ref };
}

export async function verifyOTP(phone: string, code: string, ref: string): Promise<boolean> {
  // TODO: look up { phone, code, ref } in Redis, check expiry
  // await redis.get(`otp:${phone}:${ref}`) === code
  console.log(`[auth] verifyOTP phone=${phone} code=${code} ref=${ref}`);
  return true; // stub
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

const JWT_SECRET = process.env.JWT_SECRET!;

export async function signSession(payload: Omit<SessionPayload, 'iat' | 'exp'>): Promise<string> {
  const { SignJWT } = await import('jose');
  const secret = new TextEncoder().encode(JWT_SECRET);
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);
}

export async function verifySession(token: string): Promise<SessionPayload> {
  const { jwtVerify } = await import('jose');
  const secret = new TextEncoder().encode(JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as SessionPayload;
}
