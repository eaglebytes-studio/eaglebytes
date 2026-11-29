# EagleBytes video optimization report

## Scope and safety

Derivative generation and application delivery changes are local and have not yet been pushed or deployed. With the user's approval, the seven public Neon source objects received a metadata-only Cache-Control update; no database rows/schema or source video bytes were changed, and no derivative was uploaded to Neon. The versioned derivatives are checked into the project under `public/media/optimized/`; the server maps recognized source filenames to these local derivatives. Original video assets remain available for recovery.

## Resolved Neon source objects

Names and source byte counts come from the local source audit and generated manifest. The derivative filenames and byte counts are from `public/media/optimized/manifest.json`.

| Neon source object | Original B | Desktop derivative (B) | Mobile derivative (B) | Poster (B) |
|---|---:|---|---|---:|
| `/uploads/553588c42fa27378c55eeb31.mp4` | 22,087,432 | `553588c42fa27378c55eeb31-desktop-c8dd0ccd04ed.mp4` (4,447,629) | `553588c42fa27378c55eeb31-mobile-c22a905f25e8.mp4` (1,549,976) | 37,108 |
| `/uploads/652b78cee6b4ca3bdf5b8527.mp4` | 21,493,370 | `652b78cee6b4ca3bdf5b8527-desktop-ba638eb35ef0.mp4` (3,808,931) | `652b78cee6b4ca3bdf5b8527-mobile-52b04ab12c9a.mp4` (1,332,131) | 61,310 |
| `/uploads/8a4ff8dafcd8c2230c3545b9.mp4` | 16,680,494 | `8a4ff8dafcd8c2230c3545b9-desktop-ec1c2e584d9c.mp4` (5,531,698) | `8a4ff8dafcd8c2230c3545b9-mobile-f7ff85b540cb.mp4` (2,055,508) | 33,744 |
| `/uploads/bc75578f1de65b8dbbcb3059.mp4` | 18,344,928 | `bc75578f1de65b8dbbcb3059-desktop-2e46ac3c98fa.mp4` (5,581,385) | `bc75578f1de65b8dbbcb3059-mobile-1b1af4effa66.mp4` (2,153,789) | 28,976 |
| `/uploads/d615b5d15ec1c505777f636e.mp4` | 15,252,412 | `d615b5d15ec1c505777f636e-desktop-f1f5dc571e06.mp4` (2,890,721) | `d615b5d15ec1c505777f636e-mobile-135940c47677.mp4` (1,045,052) | 34,392 |
| `/uploads/dded07f9866ce1f0c5deabbb.mp4` | 24,596,810 | `dded07f9866ce1f0c5deabbb-desktop-130081cdb5fb.mp4` (7,814,378) | `dded07f9866ce1f0c5deabbb-mobile-69aaafd12c5b.mp4` (3,008,205) | 36,652 |
| `/uploads/e9aea33791daf79189b3f6eb.mp4` | 7,847,248 | `e9aea33791daf79189b3f6eb-desktop-1a94bbab840d.mp4` (2,141,132) | `e9aea33791daf79189b3f6eb-mobile-86c5c445dcac.mp4` (859,700) | 29,682 |
| **Total** | **126,302,694** | **32,215,874** | **12,004,361** | **261,864** |

The desktop set is 74.5% smaller and the mobile set is 90.5% smaller than the combined originals. A visitor should receive at most one responsive video variant per activated card, not both desktop and mobile variants. Those set totals are not the expected initial-page transfer; offscreen video URLs remain deferred.

## Encoding and poster method

The local `scripts/optimize-media.js` workflow uses FFmpeg/FFprobe. It reads a caller-supplied local input directory, probes each source, then writes a desktop H.264 MP4 capped at 1280x720, a mobile H.264 MP4 capped at 854x480, and a WebP poster. The encodes use libx264 CRF 26 (desktop) and CRF 29 (mobile), omit audio (`-an`), preserve aspect ratio, and use `+faststart`. The source videos were confirmed to have no audio streams, so there was no source audio to remove. The measured two-second SSIM spot-check range was 0.96458–0.99164; it is a sample, not a full subjective review.

The hero source `public/media/hero.mp4` is retained. The homepage selects one hashed responsive file: desktop `public/media/hero-720p-61a7cf71d3b1.mp4` (1,238,487 B), mobile `public/media/hero-mobile-a80ed43f2fa4.mp4` (333,632 B), and `public/media/hero-poster-4d6250b3bf44.webp` (34,262 B). This replaces the original local hero file size of 17,036,543 B for normal homepage delivery.

The legacy inline demo videos were extracted byte-for-byte from their HTML to `public/demo/kolibri-studio/media/inline-867a45c0aade.mp4` (487,432 B) and `public/demo/pardus-studio/media/inline-70a8898d7d76.mp4` (481,976 B). The preparation script also created 35 small WebP demo posters from local demo media. No WebM alternatives were added: current variants use broadly supported H.264 MP4, and adding a second video format would increase checked-in assets and risks extra source selection complexity without a demonstrated benefit.

## Loading and cache behavior

- Portfolio source URLs are held in `data-src`; a poster is shown without fetching the video.
- IntersectionObserver, user interaction, responsive selection, reduced-motion/data-saving settings, and playback coordination govern activation.
- The central video lifecycle pauses offscreen video and limits simultaneous playback. On mobile, source selection does not fetch both desktop and mobile variants.
- Content-hashed first-party derivatives are served with a one-year immutable cache policy and support byte ranges. MP4 is not gzip-compressed.
- Each of the seven Neon source objects now returns `Cache-Control: public, max-age=31536000, immutable` over HTTP. Pre-update HEAD responses had no Cache-Control. Post-update HEADs returned 200; ranged GETs returned 206 with correct `Content-Range`, `video/mp4`, and `Accept-Ranges: bytes`. Checks also confirmed unchanged Content-Length and MIME type and an identical SHA-256 for a `bytes=0-65535` storage range on every object. The operation self-copied each key with metadata replacement, preserving tags and available content metadata; no project/media row or video body was changed.
- New randomized public uploads set the same immutable cache metadata. Only these seven confirmed public, randomized media keys were changed; private/authenticated assets were not included.

## Safe media workflow

1. Keep the originals and a checksum inventory; never run encodes in place or overwrite the source folder.
2. Obtain a local authorized source copy, then run `npm run optimize:media -- --input-dir "C:\path\to\source-videos"` from the project directory. The script requires an explicit input directory outside the output tree and records source hashes and output byte sizes in the manifest.
3. Inspect the video and poster on desktop and mobile, compare hashes and manifest mappings, and run `npm run test:seo`.
4. Review the project diff and deploy only with separate approval. This application-level path needs no Neon schema or row update.
5. Any future media-content migration remains a separate operation: upload new versioned objects with correct public access, `Content-Type`, `Cache-Control`, and range support; verify each URL and rollback copy; then update one project record at a time through the existing admin flow or an approved migration. Do not delete or overwrite originals until production checks and a rollback window are complete.

The approved Cache-Control update is reversible: use a self-copy with `MetadataDirective: REPLACE`, retain the current `ContentType`, other content metadata, and tags, but omit `CacheControl`. Verify that HEAD no longer reports Cache-Control and confirm the same byte-range response before considering the rollback complete. This reverses only the metadata policy, not source content.

For code deployment and rollback steps, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) and [ROLLBACK_PLAN.md](./ROLLBACK_PLAN.md). Full asset paths and sizes are in [ASSET_INVENTORY.csv](./ASSET_INVENTORY.csv).
