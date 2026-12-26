/**
 * Creates/updates the database tables during a Vercel build, so nobody has to
 * copy the database URL to their own computer to run `prisma db push`.
 *
 * - Runs only on Vercel (VERCEL=1); local `npm run build` is unchanged.
 * - Runs only for production deployments. Preview builds may share the live
 *   database, so an unmerged branch must never change its tables. Set
 *   DB_PUSH_ON_PREVIEW=1 if previews have a database of their own.
 * - Prefers Neon's direct (unpooled) connection, which schema changes need.
 * - No --accept-data-loss: a change that would delete data stops the build
 *   instead, and the previous deployment stays live.
 */
const { execSync } = require('child_process')

if (!process.env.VERCEL) {
  console.log('[db-push] Not on Vercel, skipping.')
  process.exit(0)
}

if (process.env.VERCEL_ENV !== 'production' && process.env.DB_PUSH_ON_PREVIEW !== '1') {
  console.log(`[db-push] ${process.env.VERCEL_ENV || 'Non-production'} build, leaving the database unchanged.`)
  process.exit(0)
}

const url =
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.POSTGRES_URL_NON_POOLING ||
  process.env.DATABASE_URL

if (!url) {
  console.error('[db-push] No database URL found (DATABASE_URL is not set).')
  process.exit(1)
}

console.log('[db-push] Syncing database tables with prisma/schema.prisma...')
execSync('npx prisma db push --skip-generate', {
  stdio: 'inherit',
  env: { ...process.env, DATABASE_URL: url },
})
