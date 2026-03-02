#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════
#  Royal Roots / NASAB — Deployment Script
#  Usage:
#    ./scripts/deploy.sh staging    → persistent data, mirrors legacy
#    ./scripts/deploy.sh production → FRESH START — all DBs reset to zero
# ═══════════════════════════════════════════════════════════════════════════
set -euo pipefail

ENV="${1:-}"
if [[ "$ENV" != "staging" && "$ENV" != "production" ]]; then
  echo "❌  Usage: ./scripts/deploy.sh [staging|production]"
  exit 1
fi

echo ""
echo "════════════════════════════════════════════"
echo "  NASAB Deployment — Target: ${ENV^^}"
echo "════════════════════════════════════════════"
echo ""

# ── 1. Load environment-specific .env ──────────────────────────────────────
ENV_FILE=".env.${ENV}"
if [[ ! -f "$ENV_FILE" ]]; then
  echo "❌  Missing $ENV_FILE — aborting"
  exit 1
fi
export $(grep -v '^#' "$ENV_FILE" | xargs)
echo "✅  Loaded $ENV_FILE"

# ── 2. Install dependencies ─────────────────────────────────────────────────
echo "📦  Installing dependencies..."
npm ci --prefer-offline

# ── 3. Run TypeScript type check ────────────────────────────────────────────
echo "🔍  Type checking..."
npm run type-check

# ── 4. Database strategy — KEY DIFFERENCE between envs ─────────────────────
echo ""
echo "🗄️   Database strategy for: ${ENV}"

if [[ "$ENV" == "production" ]]; then
  echo ""
  echo "⚠️  ═══════════════════════════════════════════════"
  echo "⚠️   PRODUCTION FRESH START — ALL DATA WILL BE RESET"
  echo "⚠️  ═══════════════════════════════════════════════"
  echo ""

  # Hard confirmation gate — require explicit env var
  if [[ "${CONFIRM_FRESH_START:-}" != "I_UNDERSTAND_DATA_WILL_BE_WIPED" ]]; then
    echo "❌  Set CONFIRM_FRESH_START=I_UNDERSTAND_DATA_WILL_BE_WIPED to proceed"
    exit 1
  fi

  # Drop and recreate all schemas
  echo "🗑️   Dropping all tenant schemas..."
  psql "$DATABASE_URL" -c "
    DO \$\$
    DECLARE r RECORD;
    BEGIN
      FOR r IN SELECT schema_name FROM information_schema.schemata
               WHERE schema_name LIKE 'tenant_%' LOOP
        EXECUTE 'DROP SCHEMA ' || quote_ident(r.schema_name) || ' CASCADE';
      END LOOP;
    END \$\$;
  "

  echo "🗑️   Resetting public schema..."
  psql "$DATABASE_URL" -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"

  echo "🌱  Running fresh migrations..."
  npx prisma migrate deploy

  echo "✅  Fresh start complete — zero data, zero test accounts"

elif [[ "$ENV" == "staging" ]]; then
  echo "📂  Staging: running incremental migrations (data preserved)"
  npx prisma migrate deploy

  # Optionally re-seed demo/legacy data if tables are empty
  MEMBER_COUNT=$(psql "$DATABASE_URL" -tAc "SELECT COUNT(*) FROM users;" 2>/dev/null || echo "0")
  if [[ "$MEMBER_COUNT" == "0" ]]; then
    echo "🌱  Staging DB empty — seeding legacy mirror data..."
    npx prisma db seed
  else
    echo "ℹ️   Staging has $MEMBER_COUNT users — skipping seed"
  fi
fi

# ── 5. Build Next.js ────────────────────────────────────────────────────────
echo ""
echo "🏗️   Building Next.js..."
npm run build

# ── 6. Deploy to target ─────────────────────────────────────────────────────
echo ""
if [[ "$ENV" == "production" ]]; then
  echo "🚀  Deploying to production (Vercel / custom server)..."
  # vercel deploy --prod --yes
  # OR: ssh deploy@prod-server 'cd /app && git pull && pm2 restart nasab'
else
  echo "🚀  Deploying to staging..."
  # vercel deploy --yes
fi

# ── 7. Post-deploy health check ─────────────────────────────────────────────
APP_URL="${NEXT_PUBLIC_APP_URL}"
echo ""
echo "🩺  Health check → $APP_URL/api/health"
sleep 5  # wait for boot

HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "${APP_URL}/api/health")
if [[ "$HTTP_STATUS" != "200" ]]; then
  echo "❌  Health check failed — HTTP $HTTP_STATUS"
  exit 1
fi

echo "✅  Deploy complete — $ENV is live at $APP_URL"
echo ""
