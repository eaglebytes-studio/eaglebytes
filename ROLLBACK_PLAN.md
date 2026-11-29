# EagleBytes performance rollback plan

## Safety baseline

The application changes have not been pushed or deployed. With the user's approval, Cache-Control metadata was updated on the seven public Neon video objects; their content lengths, MIME types, and sampled byte ranges were verified unchanged. No Neon database rows/schema or source video bytes were modified. No database rollback or schema migration is required.

## If a Render deployment causes a regression

1. In the Render service dashboard, redeploy the last known-good deployment. Confirm the production homepage, API, admin login, lead forms and public media behavior have recovered.
2. If a code fix is preferable, prepare a narrowly scoped follow-up and redeploy after review. If the changes were committed in discrete commits, revert only the performance commit(s); do not reset the branch or roll back unrelated SEO/privacy/user changes.
3. Keep the newly generated content-hashed assets in place during the rollback. Old deployed HTML/server code will stop referencing them; deleting assets is unnecessary and could break cached clients.
4. If the regression is isolated to video mapping, restore the previous server/API mapping and browser scripts together. Do not change Neon rows or delete source objects as a rollback measure.
5. Verify the known-good version over HTTPS and through Cloudflare. Check the homepage, one published project, media playback, `/robots.txt`, `/sitemap.xml`, API responses, forms, admin/private route headers, and consent-gated analytics.

## If local optimization fails before deployment

- Stop before deployment; production is unaffected.
- Keep original assets and the local source-audit copy unchanged. Regenerate derivatives from a separate input copy with `npm run optimize:media -- --input-dir "C:\path\to\source-videos"`.
- If a derivative is visually poor, regenerate and review it locally; do not lower quality or alter production media to meet a file-size target.
- The server can continue serving original Neon URLs if derivative mapping is removed/reverted. Test this behavior against the isolated local fixture before any production change.

## Storage and cache rollback

The seven approved source objects previously had no Cache-Control value. To undo that metadata-only update, self-copy each object with `MetadataDirective: REPLACE`, retain the current `ContentType`, other content metadata, and tags, but omit `CacheControl`. Confirm HEAD no longer reports the header and that byte-range delivery remains intact. The original cache state was unset; no source content or record rollback is needed.

For any separately approved future content migration, leave original objects and records intact until the new delivery is verified and the rollback window has passed. To roll back, repoint affected records to preserved originals through the existing authorized workflow; do not overwrite immutable objects or delete originals. Reverting future-upload cache metadata affects only subsequent uploads and does not invalidate metadata already stored on existing objects.

Do not perform destructive cleanup, Neon content writes, production media migration, push, or deployment as part of this rollback plan without separate approval.
