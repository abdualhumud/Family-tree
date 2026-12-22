'use client';

import { createContext, useContext } from 'react';
import { getTenant, type Tenant } from '@/lib/tenants';

/* Current family (tenant) for every component — white-label branding and feature flags. */
export const TenantContext = createContext<Tenant>(getTenant('al-ameen'));
export const useTenant = () => useContext(TenantContext);

/** Short family name without the "عائلة " prefix (e.g. "الأمين"). */
export const familyShortName = (t: Tenant) => t.nameAr.replace(/^عائلة\s+/, '');

/** Is a navigation tab available for this family's subscription / feature set? */
export function isTabEnabled(t: Tenant, tab: string): boolean {
  const f = t.features;
  switch (tab) {
    case 'tree':      return f.tree;
    case 'diwaniya':  return f.diwaniya;
    case 'mabarrah':  return f.mabarrah;
    case 'directory': return f.business;
    case 'heritage':  return f.heritage;
    case 'alerts':    return f.alerts;
    case 'ecosystem': return f.marketplace || f.mentorship || f.investment || f.jobboard;
    case 'ai':        return f.ai !== false;
    case 'haraj':     return f.haraj !== false;
    default:          return true; // home, profile, admin, super, flows
  }
}
