# EagleBytes performance optimization report

## Current measurement status (19 December 2026)

The Lighthouse score and transfer figures below are historical, user-supplied results and prior test evidence; they are not a current Core Web Vitals baseline. No new Lighthouse score or field CWV values are available. An attempted PageSpeed Insights API collection returned HTTP 429, so no PSI metrics were obtained.

A separate read-only production check on 19 December returned HTTP 200 for `/api/projects/trimurti-dham`; the live sitemap contained 10 project URLs as part of 41 total URLs. This supersedes the older API failure and project-omission snapshot below for those checked endpoints only. It does not certify every database operation or the Razorpay subscription API.

Use [SEO_MEASUREMENT_SETUP.md](./SEO_MEASUREMENT_SETUP.md) for the CWV collection procedure, GA4/GSC access checklist and baseline reporting requirements.

## Release status

Commit `d776ade` was pushed to `deploy/render-neon-r2`. The production site serves the new hashed hero and optimized media assets. The seven public Neon source videos also received a user-approved metadata-only Cache-Control update; no database rows/schema or source video bytes were changed.

The supplied production Lighthouse results (mobile 88, 153,888 KiB transferred, and the reported cache/render-blocking findings) remain the user-provided baseline. No new Lighthouse score is claimed.

## Root cause

The production payload is consistent with the homepage requesting all seven large Neon portfolio videos as cover media, even when those videos are below the fold. The exact seven objects and project references were resolved from the local media records. Together the source files are 126,302,694 bytes (120.452 MiB), close to the reported 123,344.7 KiB Neon transfer. Before the approved metadata update, all seven object HEAD responses had no Cache-Control value.

The application now defers portfolio video source assignment until viewport proximity or explicit interaction, uses small posters first, initializes at most one video for playback, pauses videos after leaving view, and selects one responsive derivative. The server maps known production object filenames to derivatives without changing Neon rows. The metadata change improves cache behavior on a cache miss; the deployed application change is what avoids fetching all source videos at initial page load.

The two reported `/media/hero.mp4` transfers were not conclusively explained by the original production report. The deployed page now loads a single content-hashed responsive hero asset. A production browser trace recorded one hero MP4 request in each viewport, both as `206 Partial Content`; the new request is not `/media/hero.mp4`.

## Production browser evidence after deployment

Measured in Chromium against `https://www.eaglebytes.in/` after the new homepage and assets were live. These are first-party Resource Timing totals, not Lighthouse results; third-party transfer sizes may be unavailable to Resource Timing.

| Scenario | First-party transfer | Video request | Result |
|---|---:|---|---|
| Desktop cold homepage, 1366 px viewport | 1,353,151 B | One desktop hero, 1,238,787 B transfer; HTTP 206 | Full-page scroll added no transfer. |
| Mobile cold homepage, 390 px viewport | 336,390 B | One mobile hero, 333,932 B transfer; HTTP 206 | Full-page scroll added no transfer. |
| GTM response in the existing browser consent context | 184,078 B response | `gtm.js` returned HTTP 200 | Not included in the first-party Resource Timing totals. |

**Important limitation:** `/api/projects` returned HTTP 500 in both viewports. As a result, project cards/videos were not rendered, so zero portfolio-video requests in this production run does **not** prove successful portfolio lazy loading in production. The homepage displayed its existing “work could not be loaded” error state. Local browser verification with seven synthetic project rows showed desktop full scrolling made no portfolio video requests; mobile loaded one responsive video after entering the work section.

## Production route and media checks

- `/robots.txt`: HTTP 200 and permits Googlebot and Bingbot.
- `/sitemap.xml`: HTTP 200 with the canonical homepage; dynamic project URLs were absent during this check because the published-project database query failed.
- `/admin`: HTTP 200, `X-Robots-Tag: noindex,nofollow,noarchive`, `Cache-Control: no-store`.
- Hashed hero poster: HTTP 200, `image/webp`, `Cache-Control: public, max-age=31536000, immutable`.
- Hashed optimized MP4: HTTP 206 for `Range: bytes=0-31`, `Content-Type: video/mp4`, `Accept-Ranges: bytes`, correct `Content-Range`, and immutable cache header.
- Each of the seven Neon source videos: HTTP 200 on HEAD with `Cache-Control: public, max-age=31536000, immutable` and `Content-Type: video/mp4`; each 32-byte range probe returned HTTP 206 with correct range headers.

## Neon quota issue and limits

Production `/api/projects` returned HTTP 500 and the sitemap omitted dynamic project links. A read-only connection using the configured Neon URL failed with PostgreSQL code `53000` and the message that the account or project exceeded its quota. This strongly indicates Neon quota exhaustion, but the Render service logs were unavailable to confirm that the local configured URL and service failure are identical. `/api/plans` and `/api/me` returned HTTP 200.

No paid plan upgrade was made. The database and application records were not modified. Restore the API by resolving the Neon quota within the existing free-service constraints (or after the free quota resets), then retest `/api/projects`, dynamic project pages, and sitemap inclusion. Until then, portfolio presentation and dynamic project SEO remain degraded in production.

No production Lighthouse run, FCP/LCP/TBT/CLS measurement, or database/CRM/form submission was performed. No 95+ score is claimed. See [VIDEO_OPTIMIZATION_REPORT.md](./VIDEO_OPTIMIZATION_REPORT.md), [ASSET_INVENTORY.csv](./ASSET_INVENTORY.csv), [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md), and [ROLLBACK_PLAN.md](./ROLLBACK_PLAN.md).
