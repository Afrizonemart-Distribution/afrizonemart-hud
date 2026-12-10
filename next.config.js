/** @type {import('next').NextConfig} */
// Static export (2026-12-10): HUD is a browser-only app — every page is a
// client component that talks to api.afrizonemart.com — so it builds to
// plain files in out/ and is served by a Cloudflare Worker (static assets,
// see wrangler.jsonc) instead of Vercel. No server code runs.
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

module.exports = nextConfig;
