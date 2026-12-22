# نسب · NASAB — Royal Roots Platform

منصة عائلية سعودية بعلامة بيضاء (white-label): كل عائلة تحصل على نسخة بألوانها وشعارها ووحداتها.
White-label Saudi family platform — each family ("tenant") gets its own branding, motto and feature set.

**Live demo:** https://abdualhumud.github.io/Family-tree/ (static export, simulated data)

## Run locally

```bash
npm ci
npm run dev          # http://localhost:3000
```

```bash
npm run lint         # ESLint (must stay at 0 errors / 0 warnings)
npx tsc --noEmit     # type check
npm run build        # production build
```

Test on a production build, not `next dev` (the dev badge covers the mobile "المزيد" button):

```bash
npm run build && npx next start -p 3000
```

## What's inside

| Area | Notes |
|---|---|
| Tabs | Home, Family Tree (D3), Diwaniya, Mabarrah, Business Directory, Ecosystem, Heritage Vault, Smart Alerts, NASAB AI, Haraj, User Flows, plus role pages: My Page (member), Family Admin + Members (admin), Super Admin |
| Roles & feature switches | Member / Family admin / Super admin (switch in the demo bar). Super admin sets which modules each family's plan allows; the family admin turns allowed modules on or off; members can request a module. Demo-only, stored in the browser (`src/lib/access.ts`) |
| White-label | 4 demo families; accent colour, name, logo and enabled modules follow the selected family |
| Responsive | Desktop app shell + phone layout with a bottom bar and a "المزيد" sheet |
| Planned (not live) | Moyasar payments, Unifonic OTP / Nafath login, Prisma + PostgreSQL — code exists, needs a server |

## Deploy to GitHub Pages

The `gh-pages` branch holds only the static export:

```bash
GITHUB_ACTIONS=true npm run build     # writes ./out with basePath /Family-tree
```

Then commit the contents of `out/` on top of `origin/gh-pages` (add a commit; avoid force-push).

See [`CLAUDE.md`](./CLAUDE.md) for architecture, conventions and gotchas.
