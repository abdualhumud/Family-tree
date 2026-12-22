# CLAUDE.md — NASAB / Royal Roots Platform

> Engineering memory for Claude Code. Updated continuously as the project evolves.

---

## What This Project Is

**NASAB** is a white-label Saudi family platform. Each "tenant" is a prominent family that gets a fully branded instance with its own colors, motto, logo, and feature set. The demo includes 4 families. The production product is called **Royal Roots**.

**Live URL:** https://abdualhumud.github.io/Family-tree/
**GitHub:** https://github.com/abdualhumud/Family-tree
**Local dev:** http://localhost:3000

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.1.6 (App Router, Turbopack) |
| Language | TypeScript 5 — strict mode |
| Styling | Tailwind CSS 4 + CSS variables (no module files) |
| Animation | Framer Motion |
| Charts | D3.js (family tree), Recharts |
| Auth (planned) | `jose` JWT + Unifonic SMS OTP + Nafath SSO |
| Payments (planned) | Moyasar (Mada, Apple Pay, Credit Card) |
| DB schema (planned) | Prisma + PostgreSQL |
| Deployment | GitHub Pages (static) / Vercel (full-stack) |

---

## Directory Structure

```
nasab/
├── src/
│   ├── app/
│   │   ├── page.tsx          ← Root router — all tabs wired here
│   │   ├── layout.tsx        ← RTL, Arabic fonts, global CSS
│   │   └── globals.css       ← NASAB design system CSS variables + utilities
│   ├── components/
│   │   ├── Sidebar.tsx       ← Desktop nav (collapsible, 11 modules + role pages by role)
│   │   ├── TopBar.tsx        ← Desktop header
│   │   ├── MobileNav.tsx     ← Mobile bottom bar (5 tabs + "المزيد" sheet with the rest)
│   │   ├── MobileHeader.tsx  ← Mobile top bar
│   │   ├── MobileHome.tsx    ← Mobile dashboard
│   │   ├── TenantSwitcher.tsx← White-label family picker drawer
│   │   ├── HomeDashboard.tsx ← Desktop home
│   │   ├── FamilyTree.tsx    ← D3.js lineage tree
│   │   ├── Diwaniya.tsx      ← Community hub
│   │   ├── Mabarrah.tsx      ← Family fund / charity
│   │   ├── BusinessDirectory.tsx
│   │   ├── EcosystemHub.tsx  ← Marketplace, Mentorship, Investment, Jobs
│   │   ├── HeritageVault.tsx ← 6-stage lifecycle (Capture→Restore→Tag→Museum→Legacy)
│   │   ├── SmartAlerts.tsx   ← Silat al-Rahim alerts
│   │   ├── NasabAI.tsx       ← Oracle, Pulse, Biographer, Al-Sabah Digest
│   │   ├── FamilyHaraj.tsx   ← Live auctions + 6-step deal flow
│   │   ├── UserFlows.tsx     ← 3 complete onboarding journeys (demo)
│   │   ├── MemberProfile.tsx / AdminPanel.tsx / MembersManager.tsx / SuperAdmin.tsx ← role pages
│   │   ├── ui/Toggle.tsx ← accessible switch
│   │   └── ui/QuickDialog.tsx← Shared portal dialog + useToast (add/settings actions)
│   └── lib/
│       ├── tenants.ts        ← MASTER: Tenant registry, TenantTheme interface, CSS injector (+ contrast helper)
│       ├── tenant-context.tsx← useTenant(), isTabEnabled(), familyShortName()
│       ├── data.ts           ← Shared mock data
│       ├── moyasar.ts        ← Payment gateway client + subscription plans
│       ├── access.ts         ← Demo roles + per-family feature flags + member overrides (localStorage)
│       ├── rbac.ts           ← Permission matrix + tenant provisioning
│       └── auth/index.ts     ← OTP, Nafath, JWT session helpers
├── prisma/schema.prisma      ← Full DB schema (Tenant, User, Subscription, MoyasarTransaction, etc.)
├── scripts/deploy.sh         ← Staging (persistent) vs Production (fresh start) deploy
├── .github/workflows/        ← CI/CD (needs workflow scope PAT to push)
├── next.config.ts            ← Static export + basePath (env-conditional)
├── .env.example              ← All required env vars documented
└── public/.nojekyll          ← Prevents GitHub Pages Jekyll from eating _next/ assets
```

---

## Tab Router (page.tsx)

All navigation is a single-page tab router. Active tab stored in `useState<string>`.

| Tab ID | Component | Notes |
|---|---|---|
| `home` | HomeDashboard / MobileHome | Mobile/desktop split |
| `tree` | FamilyTree | D3.js — needs `'use client'` |
| `diwaniya` | Diwaniya | |
| `mabarrah` | Mabarrah | |
| `directory` | BusinessDirectory | |
| `ecosystem` | EcosystemHub | |
| `heritage` | HeritageVault | 6 sub-tabs |
| `alerts` | SmartAlerts | |
| `ai` | NasabAI | 4 sub-tabs |
| `haraj` | FamilyHaraj | Live auction timers |
| `flows` | UserFlows | Demo onboarding journeys |
| `profile` | MemberProfile | All roles — my page, feature list, request-a-feature |
| `admin` | AdminPanel | admin + super — feature switches, member requests, join approvals |
| `members` | MembersManager | admin + super — search/filter, role, suspend, invite (05xxxxxxxx), CSV export; last active admin is protected |
| `super` | SuperAdmin | super only — features × families matrix (plan limits) |

**Pattern for adding a new tab:**
1. Add to `PAGE_TITLES` record in `page.tsx` (also drives `document.title`) and to `tabTitles` in `TopBar.tsx` and `MobileHeader.tsx`
2. Add `if (activeTab === 'x') return <MyComponent />;` in `renderPage()`
3. Add to `navItems` in `Sidebar.tsx`
4. Add to `navItems` or `moreItems` in `MobileNav.tsx` (every tab must be reachable on phones)
5. If it is a plan-gated module, add a case in `isTabEnabled()` (`tenant-context.tsx`)

---

## Multi-Tenant System

**File:** `src/lib/tenants.ts`

### Key exports
- `tenants: Tenant[]` — array of 4 demo families (NOT `TENANTS`)
- `getTenant(id)` — returns tenant by id, defaults to `al-ameen`
- `injectTenantCSS(theme)` — writes CSS vars to `document.documentElement`
- `tierLabels` — display info for sultan/nakheel/waha/naseem tiers

### 4 Demo Tenants
| ID | Family | Color | Tier |
|---|---|---|---|
| `al-ameen` | الأمين | Gold `#C9A84C` | nakheel (default) |
| `al-tuwaijri` | التويجري | Royal Blue `#1B6CA8` | sultan |
| `al-rayes` | الريّس | Emerald `#2D6A4F` | nakheel |
| `al-othman` | العثمان | Ruby `#8B1A1A` | waha |

### Critical prop names (burned by mistakes before)
- Export: `tenants` (lowercase) → import as `import { tenants as TENANTS }`
- Theme field: `primaryGlow` (NOT `glow`)
- Tenant field: `logoEmoji` (NOT `theme.logo`)
- Tenant field: `anthem` (directly on Tenant, NOT `theme.anthem`)
- TenantSwitcher props: `onSelect` + `onClose` (NOT `onTenantSwitch`, no `isOpen`)
- MobileHeader props: requires `activeTab` + `onNotifOpen`
- MobileNav props: `primaryColor` + `primaryGlow` (NOT `primaryGlow` alone)
- `NasabPlatform` (default export of page.tsx) owns the tenant state and provides `TenantContext`; `NasabShell` receives `currentTenant` / `setCurrentTenant` as props

---

## Platform Conventions (added Dec 2026)

- **Roles & feature switches:** `src/lib/access.ts` (localStorage store via `useSyncExternalStore`). Roles `member | admin | super`, switched from the demo bar. Per family & feature: `allowed` (super admin = plan) and `enabled` (family admin); live = both. `applyFlags()` in `NasabPlatform` gives the whole app an effective tenant, so `isTabEnabled`/`features` gating needs no changes. Admin/super panels read the raw tenant via `allTenants`. Restricted tabs fall back to `home` (`blocked()` in page.tsx). Demo-only: real enforcement belongs on the server (`rbac.ts`).

- **White-label theming:** `injectTenantCSS` also sets `--nasab-gold`, `--nasab-gold-rgb`, `--nasab-gold-light/-deep/-glow` from the tenant. Never hard-code `#C9A84C` / `rgba(201,168,76,x)` — use `var(--nasab-gold)` and `rgba(var(--nasab-gold-rgb), x)`. Accent colour is auto-lightened for contrast (`ensureContrast`).
- **Tenant context:** `useTenant()` / `isTabEnabled()` in `src/lib/tenant-context.tsx`. Sidebar, MobileNav and EcosystemHub hide modules not in the tenant's `features`.
- **Layout:** desktop is an app shell (100vh); pages size with `var(--page-h)`. On phones `.resp-stack` stacks side-by-side layouts and any inline `grid-template-columns` collapses (see end of globals.css). Mobile nav has a "المزيد" sheet so every tab is reachable.
- **Shared UI:** `components/ui/QuickDialog.tsx` (`QuickDialog` + `useToast`, portal-based) for add/settings actions.
- **Inline-style trap:** never put `border: 'none'` after/before `borderBottom|borderRight` in the same style object (React warns and the later one wins). Use explicit sides.
- **Components must not be defined inside render** (lint rule `react-hooks/static-components`); hoist them or call a render function.
- **Numerals:** Western digits everywhere (`toLocaleString('en-US')`, dates via `ar-SA-u-ca-gregory-nu-latn`).
- **Auth stubs:** `verifyOTP` fails closed (in-memory store with 5-min expiry, 5 attempts, single use — replace with Redis); `getJwtSecret()` throws if `JWT_SECRET` is missing/short. Never log OTP codes.
- Dev overlay badge covers the mobile "المزيد" button in `next dev`; test on `next build && next start`.

---

## Testing Checklist (run before every deploy)

1. `npx tsc --noEmit` and `npx eslint .` → both clean.
2. `npm run build && npx next start -p 3000` (kill any stale `next-server` first — an old process on :3000 silently serves the previous build).
3. Click through all tabs (11 modules, plus profile/admin/members/super under each role) on desktop (1440×900) and phone (390×844): no horizontal overflow, no console errors.
4. Walk the 3 flows in `UserFlows` (onboarding incl. invalid phone/OTP, event lifecycle, business deal incl. disabled buttons).
5. Roles: member sees no admin/members/super; admin sees admin+members; super sees all. Admin switch off → module disappears; super switch off → admin cannot re-enable; member "اطلب" → request appears for admin.
5b. Switch all 4 families: accent colour changes, module gating works (العثمان → Ecosystem shows Jobs only; الريّس → no Mentorship).
6. Every action button gives feedback (dialog/toast/download) — no dead buttons.

Known limits: sandbox may block `abdualhumud.github.io` (allow the host in the environment to verify the live site); mock data (member names, news) is still Al-Ameen-specific.

---

## Design System (globals.css)

All components use **inline styles** with these CSS variable patterns:

```css
/* NASAB base palette */
--nasab-gold:    #C9A84C
--nasab-night:   #0D0B09
--nasab-glass:   rgba(28,25,22,0.85)
--nasab-pearl:   #FAFAF8

/* Tenant-injected vars (change per family) */
--t-primary, --t-primary-dark, --t-primary-light, --t-primary-glow
--t-secondary, --t-bg, --t-surface, --t-surface-hover
--t-border, --t-border-hover, --t-text, --t-text-muted
--t-success, --t-error, --t-gradient-hero, --t-pattern-opacity
--t-font-display, --t-font-body
```

### Utility classes available
- `.glass-card` — glassmorphism card
- `.btn-primary` — gold gradient button
- `.btn-ghost` — bordered ghost button
- `.badge`, `.badge-gold`, `.badge-green` — pill badges
- `.gold-shimmer` — animated gold text shimmer
- `.arabesque-bg` — geometric Islamic pattern overlay
- `.live-indicator`, `.live-dot` — animated live/recording dots

### Fonts
Both loaded from Google Fonts in `layout.tsx`:
- **Tajawal** — headings (`fontFamily: 'Tajawal, sans-serif'`)
- **IBM Plex Sans Arabic** — body (`fontFamily: 'IBM Plex Sans Arabic, sans-serif'`)

---

## GitHub Pages Deployment

### How it works
- Static export triggered by `GITHUB_ACTIONS === "true"` in `next.config.ts`
- `basePath: "/Family-tree"` and `assetPrefix: "/Family-tree/"` set automatically
- Output goes to `out/` directory
- `public/.nojekyll` prevents Jekyll from hiding `_next/` assets

### Deploy (safe, no force-push) — used for the Dec 2026 release
```bash
rm -rf out && GITHUB_ACTIONS=true npm run build
git fetch origin gh-pages
git worktree add /tmp/ghp origin/gh-pages --detach
cd /tmp/ghp && git rm -rq . && cp -a <repo>/out/. . && git add -A && git commit -m "deploy: ..." && git push origin HEAD:gh-pages
git worktree remove --force /tmp/ghp
```
Latest deploy: see `git log origin/gh-pages` (Dec 2026: roles, feature switches and members management on top of `f6608f2`). Verified live: desktop + mobile load, no console errors, tenant accent and feature gating work.

### Deploy command (original manual redeploy — Windows)
```bash
cd "C:\Users\ngd73\OneDrive\سطح المكتب\CLAUDE\Famley tree\nasab"
taskkill /F /IM node.exe   # stop dev server first (releases .next lock)
GITHUB_ACTIONS=true npm run build
cd out
git add . && git commit -m "deploy: update" && git push origin gh-pages --force
```

### gh-pages branch
The `gh-pages` branch contains **only the static `out/` directory** — no source code. It has its own git history separate from `main`.

```
gh-pages branch layout:
├── .nojekyll
├── index.html
├── 404.html
├── _next/static/chunks/*.js
├── _next/static/chunks/*.css
└── favicon.ico
```

### Why not GitHub Actions workflow?
The PAT used to push lacked `workflow` scope. GitHub blocks writes to `.github/workflows/` at every level (git push, Contents API, Git Trees API) without this scope. Solution was direct `gh-pages` branch push instead.

To add automated CI later, create a new PAT with `repo` + `workflow` scopes, then push the `.github/workflows/deploy.yml` from the main branch.

---

## Known Windows/OneDrive Issues

### EPERM on .next during build
**Problem:** `EPERM: operation not permitted, unlink '.next/static/...'`
**Cause:** OneDrive syncs `.next/` in real-time; locks files while syncing.
**Fix:**
```bash
taskkill /F /IM node.exe    # stop dev server
rm -rf .next                 # delete cache
npm run build                # retry
```

### Dev server start
`preview_start` fails with `spawn EINVAL` due to Arabic characters in the path. Use Bash tool instead:
```bash
cd "C:\Users\ngd73\OneDrive\سطح المكتب\CLAUDE\Famley tree\nasab" && npm run dev &
# then verify: curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
```

---

## FinTech / Auth Architecture (planned, not deployed)

### Moyasar Payment Gateway
- **File:** `src/lib/moyasar.ts`
- Test publishable key prefix: `pk_test_` (client-safe)
- Secret key prefix: `sk_test_` or `sk_live_` (server-only, never commit)
- Webhook endpoint (removed for static build): was at `/api/payments/webhook`
- Supports: Mada, Apple Pay, Credit Card

### Subscription Plans
| Plan | Arabic | Monthly | Tier |
|---|---|---|---|
| `heritage` | التراث | SAR 49 | 1 |
| `ancestry_pro` | أنساب برو | SAR 149 | 2 |
| `royal_legacy` | الإرث الملكي | SAR 399 | 3 |

### RBAC Roles
| Role | Arabic | Key permission |
|---|---|---|
| `patriarch` | رب الأسرة | Full admin + member approval |
| `chronicler` | المؤرّخ | Heritage CRUD, no billing |
| `member` | عضو | Read + bid + contribute |

### Auth Flow
Phone → Unifonic SMS OTP → Nafath SSO (optional, required for Patriarch) → JWT session → Family branch selection → Patriarch approval → AI welcome tour

### Tenant Provisioning (on new family registration)
1. Create DB schema (`tenant_<id>`)
2. Create S3/R2 storage bucket
3. Store branding config
4. Assign Patriarch role to registering user
5. Send WhatsApp welcome notification

---

## Environment Variables Required

See `.env.example` for full list. Key ones:

```bash
DATABASE_URL=postgresql://...
JWT_SECRET=<64-byte hex>
NEXT_PUBLIC_MOYASAR_KEY=pk_live_...   # client-safe
MOYASAR_SECRET_KEY=sk_live_...        # server-only
MOYASAR_WEBHOOK_SECRET=...
NAFATH_CLIENT_ID=...
NAFATH_CLIENT_SECRET=...
UNIFONIC_APP_SID=...
REDIS_URL=redis://...
```

---

## Staging vs Production DB Strategy

**Staging:** `prisma migrate deploy` (incremental, data preserved, re-seeds if empty)
**Production:** DROP all `tenant_*` schemas + DROP/CREATE `public` + fresh migrate
Production requires `CONFIRM_FRESH_START=I_UNDERSTAND_DATA_WILL_BE_WIPED` env var as a safety gate.

---

## Database ERD Summary

```
TENANTS (1)
  ├──< USERS (N)
  ├──< SUBSCRIPTIONS (N)
  ├──< MOYASAR_TRANSACTIONS (N)  ← also linked to USERS and SUBSCRIPTIONS
  ├──  ENVIRONMENT_CONFIGS (1:1)
  └──< HERITAGE_ITEMS (N)
```
`tenant_id` is the universal FK on every table — complete data isolation between families.

---

## Component Patterns

### All components use `'use client'`
Every component has state/effects so they all need the directive.

### Mobile/Desktop split in page.tsx
```tsx
const [isMobile, setIsMobile] = useState(false);
useEffect(() => {
  const check = () => setIsMobile(window.innerWidth < 768);
  check();
  window.addEventListener('resize', check);
  return () => window.removeEventListener('resize', check);
}, []);
```

### Countdown hook (FamilyHaraj.tsx)
```tsx
function useCountdown(endTime: number) {
  const [rem, setRem] = useState(endTime - Date.now());
  useEffect(() => {
    const t = setInterval(() => setRem(endTime - Date.now()), 1000);
    return () => clearInterval(t);
  }, [endTime]);
  const s = Math.max(0, Math.floor(rem / 1000));
  return { d: Math.floor(s/86400), h: Math.floor((s%86400)/3600), m: Math.floor((s%3600)/60), s: s%60 };
}
```

### Inline glassmorphism card (reusable pattern)
```tsx
const glassCard: React.CSSProperties = {
  background: 'rgba(28,25,22,0.85)',
  border: '1px solid rgba(201,168,76,0.15)',
  borderRadius: '14px',
  backdropFilter: 'blur(12px)',
};
```

---

## Scripts

```bash
npm run dev        # local dev (no basePath)
npm run build      # production build (with basePath if GITHUB_ACTIONS=true)
npm run lint       # ESLint

GITHUB_ACTIONS=true npm run build   # simulate Pages build locally
```

---

## GitHub / Git Notes

- **Repo:** `abdualhumud/Family-tree` (public)
- **main branch:** source code (44 files, all components + lib)
- **gh-pages branch:** compiled static output only
- **PAT scope needed for workflow files:** `repo` + `workflow` (currently only `repo`)
- **Pages source:** `gh-pages` branch, `/` root
- **Pages URL:** `https://abdualhumud.github.io/Family-tree/`

---

## What Works on GitHub Pages vs What Needs a Server

| Feature | GitHub Pages | Needs Server |
|---|---|---|
| All UI tabs and navigation | ✅ | |
| White-label tenant switching | ✅ | |
| NASAB AI (simulated) | ✅ | |
| Family Haraj (simulated) | ✅ | |
| Heritage Vault (simulated) | ✅ | |
| User Flows (simulated) | ✅ | |
| Moyasar payment processing | ❌ | ✅ |
| OTP SMS / Nafath auth | ❌ | ✅ |
| Database / real member data | ❌ | ✅ |
| Webhook receivers | ❌ | ✅ |
| File upload / storage | ❌ | ✅ |
