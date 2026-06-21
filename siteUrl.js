// lib/siteUrl.js
// Resolves the canonical site URL with zero required configuration.
//
// Priority:
// 1. NEXT_PUBLIC_SITE_URL — set this manually once you know your final
//    domain (recommended, especially after attaching a custom domain).
// 2. VERCEL_PROJECT_PRODUCTION_URL — auto-provided by Vercel on production
//    deploys, no setup needed.
// 3. VERCEL_URL — auto-provided by Vercel on every deploy (preview/prod).
// 4. localhost fallback for local dev.

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
}
