/**
 * Moyasar Payment Gateway — Royal Roots Platform
 * Supports: Mada, Apple Pay, Credit Card
 * Docs: https://moyasar.com/docs
 */

/* ── Environment ─────────────────────────────────────────────────────────── */
const MOYASAR_SECRET_KEY  = process.env.MOYASAR_SECRET_KEY!;   // sk_live_... / sk_test_...
const MOYASAR_PUBLIC_KEY  = process.env.NEXT_PUBLIC_MOYASAR_KEY!; // pk_test_... (client-safe)
const MOYASAR_API         = 'https://api.moyasar.com/v1';
const MOYASAR_WEBHOOK_SECRET = process.env.MOYASAR_WEBHOOK_SECRET!;

/* ── Types ───────────────────────────────────────────────────────────────── */
export type PaymentMethod = 'creditcard' | 'mada' | 'applepay';
export type PaymentStatus = 'initiated' | 'paid' | 'failed' | 'authorized' | 'refunded' | 'voided';

export interface MoyasarPaymentSource {
  type: PaymentMethod;
  name?: string;
  number?: string;        // masked PAN
  message?: string;       // decline reason
  transaction_url?: string; // 3DS redirect
}

export interface MoyasarPayment {
  id: string;
  status: PaymentStatus;
  amount: number;          // in halalas (SAR × 100)
  currency: 'SAR';
  description: string;
  metadata: Record<string, string>;
  source: MoyasarPaymentSource;
  invoice_id: string | null;
  ip: string | null;
  callback_url: string;
  created_at: string;
  updated_at: string;
}

export interface CreatePaymentParams {
  amount: number;          // in halalas
  currency?: 'SAR';
  description: string;
  source: {
    type: PaymentMethod;
    name?: string;
    number?: string;
    cvc?: string;
    month?: string;
    year?: string;
  };
  callback_url: string;
  metadata?: Record<string, string>;
}

export interface MoyasarWebhookEvent {
  id: string;
  type: 'payment_paid' | 'payment_failed' | 'payment_refunded' | 'payment_authorized';
  data: MoyasarPayment;
  created_at: string;
}

/* ── Subscription Plans ──────────────────────────────────────────────────── */
export const SUBSCRIPTION_PLANS = {
  heritage: {
    id: 'heritage',
    nameAr: 'التراث',
    nameEn: 'Heritage',
    monthlyHalalas: 4900 * 100,   // SAR 49 / month
    yearlyHalalas:  490 * 100,    // SAR 490 / year (≈ 17% discount)
    tier: 1,
  },
  ancestry_pro: {
    id: 'ancestry_pro',
    nameAr: 'أنساب برو',
    nameEn: 'Ancestry Pro',
    monthlyHalalas: 14900 * 100,  // SAR 149 / month
    yearlyHalalas:  1490 * 100,   // SAR 1,490 / year
    tier: 2,
  },
  royal_legacy: {
    id: 'royal_legacy',
    nameAr: 'الإرث الملكي',
    nameEn: 'Royal Legacy',
    monthlyHalalas: 39900 * 100,  // SAR 399 / month
    yearlyHalalas:  3990 * 100,   // SAR 3,990 / year
    tier: 3,
  },
} as const;

export type PlanId = keyof typeof SUBSCRIPTION_PLANS;

/* ── Authorization header ────────────────────────────────────────────────── */
function authHeader(): Record<string, string> {
  const encoded = Buffer.from(`${MOYASAR_SECRET_KEY}:`).toString('base64');
  return {
    Authorization: `Basic ${encoded}`,
    'Content-Type': 'application/json',
  };
}

/* ── Create Payment ──────────────────────────────────────────────────────── */
export async function createPayment(params: CreatePaymentParams): Promise<MoyasarPayment> {
  const res = await fetch(`${MOYASAR_API}/payments`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ ...params, currency: params.currency ?? 'SAR' }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`Moyasar error: ${err.message ?? res.status}`);
  }
  return res.json();
}

/* ── Fetch Single Payment ────────────────────────────────────────────────── */
export async function fetchPayment(paymentId: string): Promise<MoyasarPayment> {
  const res = await fetch(`${MOYASAR_API}/payments/${paymentId}`, {
    headers: authHeader(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Payment not found: ${paymentId}`);
  return res.json();
}

/* ── Issue Refund ────────────────────────────────────────────────────────── */
export async function refundPayment(paymentId: string, amountHalalas?: number): Promise<MoyasarPayment> {
  const body: Record<string, unknown> = {};
  if (amountHalalas) body.amount = amountHalalas;

  const res = await fetch(`${MOYASAR_API}/payments/${paymentId}/refund`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Refund failed for ${paymentId}`);
  return res.json();
}

/* ── Verify Webhook Signature ────────────────────────────────────────────── */
import crypto from 'crypto';

export function verifyMoyasarWebhook(rawBody: string, signatureHeader: string): boolean {
  if (!MOYASAR_WEBHOOK_SECRET) return false;
  const expected = crypto
    .createHmac('sha256', MOYASAR_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signatureHeader));
}

/* ── Apple Pay Session (client helper) ──────────────────────────────────── */
export const MOYASAR_PUBLIC_KEY_EXPORT = MOYASAR_PUBLIC_KEY;

/* ── Payment failure retry config ───────────────────────────────────────── */
export const RETRY_POLICY = {
  attempts: 3,
  intervalHours: [1, 24, 72], // retry after 1h, 24h, 72h
  softLockAfterFailures: 2,   // lock premium features after 2nd consecutive failure
  gracePeriodDays: 3,         // allow access for 3 days before hard lock
};
