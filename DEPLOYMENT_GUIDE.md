# Render deployment guide

## Deployment status

Application code is prepared locally and **has not been pushed or deployed yet**. The user has approved commit, push and Render deployment. No Neon database row/schema migration is needed. With explicit approval, Cache-Control metadata has already been updated on the seven public source videos; their bytes and database references were not changed.

## Before deployment

1. Review the local diff and preserve the existing privacy-policy edit.
2. Use Node.js 22.13+ and run `npm run test:seo`, `node --check server.js`, `node --check public/lib.js`, `node --check public/home.js`, `node --check public/site.js`, `node --check public/admin.js`, and `git diff --check`.
3. Ensure the intended Render branch is `deploy/render-neon-r2` and verify automatic deploy settings before any push; no push is part of this task.
4. Confirm Render environment variables remain configured: `DATABASE_URL`, the six Neon Object Storage settings, `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Do not copy secrets into source files or logs.
5. Optionally configure a valid `INDEXNOW_KEY` using Render’s environment UI. The key must be 8–128 alphanumeric/hyphen characters; keep it out of public source control.
6. Confirm Cloudflare’s origin and HTTPS settings still point to the Render service and canonical `www` host.
7. Review [VIDEO_OPTIMIZATION_REPORT.md](./VIDEO_OPTIMIZATION_REPORT.md) and [ASSET_INVENTORY.csv](./ASSET_INVENTORY.csv). The generated media and manifest are part of the deploy; no database write or migration is needed.

## Deploy through Render

1. After approval, push the reviewed changes to the intended branch or use Render’s manual deploy for that branch.
2. Watch the Render deployment log for successful Node startup and any database/storage initialization errors. The existing startup schema initialization runs as before; this task adds no schema migration.
3. Verify the deployed commit/build and confirm the Render health page responds.
4. Purge only relevant Cloudflare-cached URLs if stale content remains; do not broadly change caching rules without checking private/API behavior.

## Post-deploy checks

Use a browser or `curl` to verify:

- `https://www.eaglebytes.in/robots.txt` and `/sitemap.xml`: HTTP 200, correct content types, current sitemap URLs.
- `https://eaglebytes.in/` and `http://www.eaglebytes.in/`: redirect to the HTTPS canonical `www` origin, preserving path/query.
- Home, services, solutions, portfolio and a published project: canonical points to the HTTPS `www` URL; titles/descriptions are relevant; public pages are indexable.
- `/admin`, `/account`, `/login`, `/register`: functionality still works as before, response includes `X-Robots-Tag: noindex,nofollow,noarchive` and `Cache-Control: no-store`; none appear in the sitemap.
- A nonexistent project: HTTP 404 and noindex.
- `/api/projects`: still returns public published projects, with API noindex headers.
- A public uploaded image/video: redirects to Neon Object Storage and the final object is fetchable over HTTPS. The seven audited videos currently return HTTP 200 on HEAD with immutable Cache-Control and HTTP 206 for byte ranges; verify the app redirect and Cloudflare path after deployment.
- A hash-named hero asset: one-year immutable caching; an uncached JS request with `Accept-Encoding: gzip` returns gzip; video range request returns 206.
- An optimized portfolio poster loads without its MP4; scrolling does not fetch every video. On mobile, verify only the mobile derivative is requested, then check playback, pause-on-exit, reduced motion and data-saving preferences.
- From a cold browser session, capture the initial network transfer with no scrolling, then separately capture after scrolling and interacting with portfolio videos. Check initiators and `206` range entries when investigating duplicate `/media/hero.mp4` transfers. Do not compare the synthetic local browser figures directly to production Lighthouse.
- Verify actual Render and Cloudflare response headers for Cache-Control, Content-Type, ETag/Last-Modified, Content-Encoding and video range support. CDN behavior can differ from local tests.
- If IndexNow is configured, `/<INDEXNOW_KEY>.txt` returns the key and project mutation notifications are logged/accepted without breaking admin actions.

Finally submit the sitemap in Google Search Console and Bing Webmaster Tools, then use their URL inspection/crawl tools. Monitor Render, Cloudflare and Neon quotas; do not upgrade a paid plan unless separately approved.

## Optional future Neon media migration

The application deployment does not rewrite existing Neon records or video content. The seven audited public videos already have immutable Cache-Control metadata from the separately approved metadata-only update. Treat any future content migration as a separately approved task. Preserve source objects; upload new versioned objects with validated public access, MIME type, immutable cache metadata, HTTPS, and byte-range behavior; verify each new URL and rollback copy; update records through the existing admin workflow or an explicitly reviewed migration; then monitor production before any separately approved cleanup. Do not expose storage credentials or use an unrestricted media proxy.
