'use client';

import { useSyncExternalStore } from 'react';
import { tenants, type Tenant } from '@/lib/tenants';

/* ─────────────────────────────────────────────────────────────────────────────
   ACCESS — roles + per-family feature switches (demo store, persisted locally)

   Two switches per feature and family:
     allowed → set by the SUPER ADMIN (is the module part of this family's plan?)
     enabled → set by the family ADMIN (does the family want it on right now?)
   A module is live only when allowed && enabled.
───────────────────────────────────────────────────────────────────────────── */

export type Role = 'member' | 'admin' | 'super';

export const ROLE_INFO: Record<Role, { label: string; icon: string; desc: string }> = {
  member: { label: 'عضو',          icon: '👤', desc: 'يتصفّح ما فعّلته العائلة' },
  admin:  { label: 'مدير العائلة', icon: '👑', desc: 'يشغّل الخصائص ويدير الأعضاء' },
  super:  { label: 'سوبر أدمن',    icon: '🛡️', desc: 'يتحكم بكل العائلات والباقات' },
};

export interface FeatureDef { key: string; label: string; icon: string; group: 'core' | 'economy' | 'smart' }

export const FEATURES: FeatureDef[] = [
  { key: 'tree',        label: 'شجرة العائلة',     icon: '🌳', group: 'core' },
  { key: 'diwaniya',    label: 'الديوانية',        icon: '🏛️', group: 'core' },
  { key: 'mabarrah',    label: 'المبرّة',           icon: '💰', group: 'core' },
  { key: 'heritage',    label: 'خزينة التراث',     icon: '📜', group: 'core' },
  { key: 'alerts',      label: 'صلة الرحم',        icon: '🔔', group: 'core' },
  { key: 'business',    label: 'دليل الأعمال',     icon: '🗂️', group: 'economy' },
  { key: 'marketplace', label: 'السوق',            icon: '🛒', group: 'economy' },
  { key: 'mentorship',  label: 'الإرشاد',          icon: '🧭', group: 'economy' },
  { key: 'investment',  label: 'الاستثمار',        icon: '📈', group: 'economy' },
  { key: 'jobboard',    label: 'التوظيف',          icon: '💼', group: 'economy' },
  { key: 'ai',          label: 'NASAB AI',         icon: '🤖', group: 'smart' },
  { key: 'haraj',       label: 'حراج العائلة',     icon: '🏺', group: 'smart' },
];

export const GROUP_LABEL: Record<FeatureDef['group'], string> = {
  core: 'الأساسيات', economy: 'الاقتصاد', smart: 'الذكاء والحراج',
};

interface Flag { allowed: boolean; enabled: boolean }
export interface FeatureRequest { id: string; tenantId: string; feature: string; by: string }

export type MemberRole = 'member' | 'chronicler' | 'admin';
export type MemberStatus = 'active' | 'suspended';
export const MEMBER_ROLE_LABEL: Record<MemberRole, string> = { member: 'عضو', chronicler: 'مؤرّخ', admin: 'مدير' };
export interface Invite { id: string; tenantId: string; name: string; phone: string }

interface AccessState {
  role: Role;
  /** per family, per member id: role / status overrides set by the admin */
  members: Record<string, Record<string, { role?: MemberRole; status?: MemberStatus }>>;
  invites: Invite[];
  /** only overrides are stored; defaults come from the tenant's plan */
  flags: Record<string, Record<string, Partial<Flag>>>;
  requests: FeatureRequest[];
}

const DEFAULT_STATE: AccessState = { role: 'member', members: {}, invites: [], flags: {}, requests: [] };
const KEY = 'nasab-access-v1';

let state: AccessState = DEFAULT_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch { /* ignore corrupt storage */ }
}
function commit(next: AccessState) {
  state = next;
  try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
  listeners.forEach(l => l());
}
function subscribe(cb: () => void) { load(); listeners.add(cb); return () => { listeners.delete(cb); }; }
const getSnapshot = () => { load(); return state; };
const getServerSnapshot = () => DEFAULT_STATE;

export const useAccessState = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

/* ── Reading ── */
export function baseAllowed(t: Tenant, key: string): boolean {
  const f = t.features as unknown as Record<string, boolean | undefined>;
  return f[key] ?? true; // ai / haraj are open unless a plan says otherwise
}
export function getFlag(s: AccessState, t: Tenant, key: string): Flag {
  const o = s.flags[t.id]?.[key];
  return { allowed: o?.allowed ?? baseAllowed(t, key), enabled: o?.enabled ?? true };
}
export const isLive = (s: AccessState, t: Tenant, key: string) => {
  const f = getFlag(s, t, key); return f.allowed && f.enabled;
};

/** The tenant as members see it: features reduced to what is allowed AND enabled. */
export function applyFlags(t: Tenant, s: AccessState): Tenant {
  const features = { ...t.features } as unknown as Record<string, boolean>;
  for (const f of FEATURES) features[f.key] = isLive(s, t, f.key);
  return { ...t, features: features as unknown as Tenant['features'] };
}

/* ── Writing ── */
function patch(tenantId: string, key: string, p: Partial<Flag>) {
  commit({ ...state, flags: { ...state.flags, [tenantId]: { ...state.flags[tenantId], [key]: { ...state.flags[tenantId]?.[key], ...p } } } });
}
export const setRole = (role: Role) => commit({ ...state, role });
export const setEnabled = (tenantId: string, key: string, enabled: boolean) => patch(tenantId, key, { enabled });
export const setAllowed = (tenantId: string, key: string, allowed: boolean) => patch(tenantId, key, { allowed });
export const resetTenantFlags = (tenantId: string) => {
  const { [tenantId]: _drop, ...rest } = state.flags; void _drop;
  commit({ ...state, flags: rest });
};
export const addRequest = (tenantId: string, feature: string, by: string) => {
  if (state.requests.some(r => r.tenantId === tenantId && r.feature === feature)) return false;
  commit({ ...state, requests: [...state.requests, { id: `${Date.now()}-${feature}`, tenantId, feature, by }] });
  return true;
};
export const dismissRequest = (id: string) => commit({ ...state, requests: state.requests.filter(r => r.id !== id) });

function patchMember(tenantId: string, id: string, p: { role?: MemberRole; status?: MemberStatus }) {
  commit({ ...state, members: { ...state.members, [tenantId]: { ...state.members[tenantId], [id]: { ...state.members[tenantId]?.[id], ...p } } } });
}
export const setMemberRole = (tenantId: string, id: string, role: MemberRole) => patchMember(tenantId, id, { role });
export const setMemberStatus = (tenantId: string, id: string, status: MemberStatus) => patchMember(tenantId, id, { status });
export const addInvite = (tenantId: string, name: string, phone: string) =>
  commit({ ...state, invites: [...state.invites, { id: `inv-${Date.now()}`, tenantId, name, phone }] });
export const removeInvite = (id: string) => commit({ ...state, invites: state.invites.filter(i => i.id !== id) });

export const allTenants = tenants;
