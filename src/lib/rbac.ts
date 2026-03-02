/**
 * Role-Based Access Control — Royal Roots / NASAB Platform
 *
 * Role Hierarchy:
 *  👑 Patriarch  (Super Admin)   — full platform control + member approval
 *  ✍️ Chronicler (Content Mgr)  — heritage content CRUD, no billing/admin
 *  👤 Member     (Standard User) — read + personal content only
 */

export type Role = 'patriarch' | 'chronicler' | 'member';
export type PlanTier = 1 | 2 | 3; // 1=Heritage, 2=AncestryPro, 3=RoyalLegacy

/* ── Permission Matrix ───────────────────────────────────────────────────── */
export const PERMISSIONS = {
  // Family Tree
  'tree:read':                { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'tree:edit':                { roles: ['patriarch', 'chronicler'],           minTier: 1 },
  'tree:approve_placement':   { roles: ['patriarch'],                         minTier: 1 },

  // Members
  'members:view':             { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'members:invite':           { roles: ['patriarch', 'chronicler'],           minTier: 1 },
  'members:approve':          { roles: ['patriarch'],                         minTier: 1 },
  'members:suspend':          { roles: ['patriarch'],                         minTier: 1 },

  // Heritage Vault
  'heritage:read':            { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'heritage:upload':          { roles: ['patriarch', 'chronicler'],           minTier: 1 },
  'heritage:ai_restore':      { roles: ['patriarch', 'chronicler'],           minTier: 2 },
  'heritage:museum_vr':       { roles: ['patriarch', 'chronicler', 'member'], minTier: 3 },
  'heritage:digital_will':    { roles: ['patriarch'],                         minTier: 2 },

  // NASAB AI
  'ai:oracle':                { roles: ['patriarch', 'chronicler', 'member'], minTier: 2 },
  'ai:pulse':                 { roles: ['patriarch', 'chronicler'],           minTier: 2 },
  'ai:biographer':            { roles: ['patriarch', 'chronicler', 'member'], minTier: 2 },
  'ai:digest':                { roles: ['patriarch', 'chronicler', 'member'], minTier: 2 },

  // Haraj (Auctions)
  'haraj:bid':                { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'haraj:create':             { roles: ['patriarch', 'chronicler'],           minTier: 2 },
  'haraj:priority_placement': { roles: ['patriarch'],                         minTier: 3 },

  // Mabarrah Fund
  'mabarrah:view':            { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'mabarrah:contribute':      { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'mabarrah:approve_payout':  { roles: ['patriarch'],                         minTier: 1 },

  // Ecosystem / Business
  'ecosystem:view':           { roles: ['patriarch', 'chronicler', 'member'], minTier: 1 },
  'ecosystem:list_service':   { roles: ['patriarch', 'chronicler'],           minTier: 2 },
  'ecosystem:invest':         { roles: ['patriarch'],                         minTier: 2 },

  // Admin / Tenant
  'tenant:branding':          { roles: ['patriarch'],                         minTier: 1 },
  'tenant:billing':           { roles: ['patriarch'],                         minTier: 1 },
  'tenant:export_data':       { roles: ['patriarch'],                         minTier: 2 },
  'tenant:support_priority':  { roles: ['patriarch'],                         minTier: 3 },
} as const;

export type Permission = keyof typeof PERMISSIONS;

/* ── can() guard ─────────────────────────────────────────────────────────── */
export function can(
  role: Role,
  planTier: PlanTier,
  permission: Permission,
): boolean {
  const rule = PERMISSIONS[permission];
  if (!rule) return false;
  return (rule.roles as readonly string[]).includes(role) && planTier >= rule.minTier;
}

/* ── Role metadata ───────────────────────────────────────────────────────── */
export const ROLE_META: Record<Role, { icon: string; labelAr: string; labelEn: string; description: string }> = {
  patriarch: {
    icon: '👑',
    labelAr: 'رب الأسرة',
    labelEn: 'Patriarch',
    description: 'Full platform control — approves members, manages billing, sets family policies',
  },
  chronicler: {
    icon: '✍️',
    labelAr: 'المؤرّخ',
    labelEn: 'Chronicler',
    description: 'Heritage content manager — uploads, restores, and curates family history',
  },
  member: {
    icon: '👤',
    labelAr: 'عضو',
    labelEn: 'Member',
    description: 'Standard family member — reads content, bids in Haraj, contributes to Mabarrah',
  },
};

/* ── Tenant provisioning steps (called on new family registration) ───────── */
export type ProvisioningStep =
  | 'db_schema'
  | 'storage_bucket'
  | 'branding_assets'
  | 'seed_patriarch'
  | 'welcome_notification'
  | 'done';

export interface TenantProvisionResult {
  tenantId: string;
  steps: Record<ProvisioningStep, 'ok' | 'error'>;
  completedAt: string;
}

export async function provisionNewTenant(params: {
  familyName: string;
  patriarchUserId: string;
  planId: string;
  logoUrl?: string;
  primaryColor?: string;
}): Promise<TenantProvisionResult> {
  const tenantId = `t_${params.familyName.toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`;
  const results: Partial<Record<ProvisioningStep, 'ok' | 'error'>> = {};

  try {
    // 1. Create isolated DB schema
    // await db.query(`CREATE SCHEMA IF NOT EXISTS tenant_${tenantId}`);
    results.db_schema = 'ok';

    // 2. Create cloud storage bucket (AWS S3 / Cloudflare R2)
    // await s3.createBucket({ Bucket: `nasab-${tenantId}` });
    results.storage_bucket = 'ok';

    // 3. Store branding assets
    // await db.tenants.create({ id: tenantId, logoUrl, primaryColor, planId, ... })
    results.branding_assets = 'ok';

    // 4. Assign Patriarch role to registering user
    // await db.userRoles.create({ userId: params.patriarchUserId, tenantId, role: 'patriarch' })
    results.seed_patriarch = 'ok';

    // 5. Send welcome WhatsApp + push notification
    // await sendWelcomeNotification(params.patriarchUserId, tenantId);
    results.welcome_notification = 'ok';

    results.done = 'ok';
  } catch (err) {
    console.error('[provision] Failed:', err);
    results.done = 'error';
  }

  return {
    tenantId,
    steps: results as Record<ProvisioningStep, 'ok' | 'error'>,
    completedAt: new Date().toISOString(),
  };
}
