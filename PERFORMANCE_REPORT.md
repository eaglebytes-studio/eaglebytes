# EagleBytes performance optimization report

## Status and scope

Application changes and generated derivatives remain local; no Render deployment or Git push has happened yet. With the user's approval, Cache-Control metadata was updated on the seven public Neon source videos. No database rows/schema or video content bytes were changed. The project remains a Node.js HTTP server with static HTML/CSS/JavaScript, Neon PostgreSQL/Object Storage, Render hosting, and Cloudflare in front.

The supplied production Lighthouse results (mobile 88, 153,888 KiB transferred, and the reported cache/render-blocking findings) are a user-provided baseline. They were not reproduced against production. The project has no configured production build or Lighthouse runner, so no new Lighthouse score is claimed.

## Root cause

The production payload is consistent with the homepage requesting all seven large Neon portfolio videos as cover media, even when those videos are below the fold. The exact seven objects and project references were resolved from the local media records. Together the source files are 126,302,694 bytes (120.452 MiB), close to the reported 123,344.7 KiB Neon transfer. Before the approved metadata update, all seven object HEAD responses had no Cache-Control value. The mismatch between the stated total media bytes and the PageSpeed total is expected from different measurement units and request accounting; it is not evidence that the files were already optimized.

Local changes defer portfolio video source assignment until viewport proximity or explicit interaction, use a small poster first, initialize at most one video for playback, pause videos after leaving view, and select one responsive derivative. The server maps known production object filenames to derivatives without changing Neon rows. These application changes cannot reduce website video transfers until deployed. The seven original storage objects now have a one-year immutable cache policy, but this alone does not reduce bytes transferred on a cache miss.

The two reported `/media/hero.mp4` transfers are not explained conclusively by source inspection. They may reflect duplicate initialization, separate Lighthouse navigations, or range/partial requests; no production request trace was available. The homepage now chooses one content-hashed desktop or mobile hero asset and uses a poster. Confirm the request initiator and `206 Partial Content` entries in a production browser trace after deployment.

## Local measured evidence

Measurements are from the local preview with synthetic project rows, not production data. Transfer numbers are Resource Timing encoded-body sizes for the tested browser session and are not comparable to the supplied production Lighthouse run.

| Scenario | Measured transfer | Observation |
|---|---:|---|
| Desktop cold homepage, before scrolling | 1,625,176 B (1.550 MiB) | No portfolio MP4 requested. |
| Desktop after full-page scroll | 1,625,176 B (1.550 MiB) | No portfolio MP4 source was initialized by scrolling alone. |
| Desktop portfolio hover | One desktop variant, 2,141,432 B reported by Resource Timing | The corresponding video loaded on demand; pointer exit paused playback. |
| Mobile cold homepage, 390 px viewport | 720,321 B (0.687 MiB) | No portfolio MP4 requested. |
| Mobile after entering the work section | 2,270,597 B (2.165 MiB) | One responsive mobile variant was loaded. |
| Reduced-motion session | No hero or portfolio video source initialized | Poster/content behavior remains available. |

The homepage numbers include the selected hero asset, local fonts, page resources, and test environment overhead. The desktop and mobile cases are separate cold sessions. The portfolio browser test used seven synthetic project rows and must not be interpreted as production telemetry.

## Delivery and server checks

- The SEO smoke test exercises robots/sitemap and public/private route behavior, the dynamic-project HTML head, static-media response policies, ETag handling, and byte-range video delivery. A valid local range request returns `206 Partial Content`, `Content-Type: video/mp4`, and `Accept-Ranges: bytes`.
- Content-hashed local media is configured for `Cache-Control: public, max-age=31536000, immutable`; HTML and mutable/API responses retain revalidation or private/no-store policies as appropriate.
- The seven public Neon video objects now return `Cache-Control: public, max-age=31536000, immutable` over HTTP. Each HEAD returned 200 with `Content-Type: video/mp4`; each range request returned 206, `Accept-Ranges: bytes`, and the correct `Content-Range`. Object HEAD checks preserved content length and MIME type, and a ranged GET of bytes 0–65,535 matched the pre-update SHA-256. The update was a metadata-only self-copy with original tags and available metadata preserved; no database row or video bytes changed.
- Future randomized public storage uploads set the same immutable cache metadata. Existing object updates are not applied to private or authenticated media.
- Static text compression is limited to compressible resources; MP4/WebP assets are not gzip-compressed.
- Validation also covers consent-gated GTM, quote form submission in an isolated local database, an admin enquiry/media-preview flow, desktop/mobile layouts, and the dynamic project SEO regression.
- See [VIDEO_OPTIMIZATION_REPORT.md](./VIDEO_OPTIMIZATION_REPORT.md), [ASSET_INVENTORY.csv](./ASSET_INVENTORY.csv), and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for per-asset figures and operational details.

## Results not available

- No production website network-payload, duplicate-hero initiator, or Lighthouse measurement was collected. Public Neon object HEAD and range responses were verified after the metadata update; Render/Cloudflare page delivery still needs post-deploy verification.
- No production database/CRM, consent analytics in a live GTM container, or live lead delivery was tested. Form validation used synthetic local data.
- The reported mobile/desktop Lighthouse targets are goals, not verified outcomes. A live Lighthouse score cannot be inferred from local Resource Timing.
- Any production Render/Cloudflare cache layer may alter headers; verify the deployed response and CDN cache behavior directly.
