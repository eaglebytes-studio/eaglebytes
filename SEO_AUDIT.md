# Technical SEO audit

## Latest implementation status (1 December 2026)

On 7 December 2026, the checked-in HTML pages were migrated to Next.js/Node.js rendering from JSON and removed. The historical production checks below refer to the 1 December deployment.

The release was deployed to Render as commit `7287382` on 1 December 2026. Production checks returned HTTP 200 for the homepage, robots.txt, sitemap, all 13 static service detail pages and required public assets. The sitemap contains 13/13 service URLs. `/services` renders all 13 specialist links. `/admin`, `/account`, `/login` and `/register` returned noindex/no-store; unauthenticated `/api/admin/projects` returned 401 with noindex/no-store.

The 13 pages are generated from `service-pages.json`. Each has a canonical, unique title/description, service-specific copy and FAQs; the server adds Open Graph/Twitter metadata, Organization/WebSite/WebPage, BreadcrumbList and Service JSON-LD, and sitemap entries. The local SEO/outage smoke suite passed before deployment.

The last user-reported webmaster evidence said Google Live URL inspection passed while Bing still reported a robots.txt block. No new Google/Bing Live inspection was performed after deployment. A successful production HTTP request or simulated crawler user-agent does not prove a verified search-engine crawler can fetch the production site.

The implementation adds only non-identifying analytics event names after optional analytics consent and discloses them in the privacy policy. The GTM container’s configured triggers and actual GA4 receipt are not verified. Robots rules, DNS, CDN/security settings, and IndexNow configuration were not changed.

## Scope and stack

The primary site is rendered by Next.js from `content/site-pages.json`, with service detail pages generated from `service-pages.json`. The custom Node HTTP server (`server.js`) provides APIs, sitemap/robots endpoints, and project demo pages rendered from JSON in `app/demo/content/`. Render hosts the Node service; Neon PostgreSQL stores production data, Neon Object Storage serves uploaded portfolio media, and Cloudflare fronts the site. The former checked-in HTML pages and demo entrypoints have been removed.

The app implements the SEO endpoints and page routing itself. There is no separate Render rewrite file, framework router, or `.htaccess` dependency. `render.yaml` configures the service and its environment.

## Crawl and index controls

- `GET /robots.txt` returns plain text with `Allow: /` for Googlebot, Bingbot and the default user agent, plus the sitemap URL.
- `/api/` is disallowed from crawling and responses carry `X-Robots-Tag: noindex,nofollow,noarchive`.
- `/admin`, `/account`, `/login` and `/register` remain directly routable for their existing functionality but receive a noindex meta tag, `X-Robots-Tag: noindex,nofollow,noarchive`, and `Cache-Control: no-store`.
- Public uploaded media is not disallowed in robots rules, so linked project imagery can be crawled.
- Unknown routes and unpublished project slugs return an HTTP 404 and noindex headers.
- `robots.txt` is not an access-control mechanism; private route authorization remains the application’s responsibility.

## Sitemap

`GET /sitemap.xml` returns XML with HTTP 200 and `application/xml`. It includes the canonical home, about, services, solutions, portfolio, pricing, privacy and terms pages, all 13 service detail pages, converted demo routes, and published project slugs from the configured database. It excludes admin, account, login, register, API and unpublished project routes.

Page and demo entries use the modification date of their JSON content source. Dynamic project entries intentionally omit `lastmod`: the schema has `created_at` but no trustworthy update timestamp, and using a template or creation date as a modified date would be misleading. The route logs a database lookup error rather than hiding it.

## Canonicals, redirects and metadata

- Canonical origin: `https://www.eaglebytes.in`.
- The Node server redirects the apex host and HTTP `www` requests to HTTPS `www`, preserving path and query.
- Trailing slashes are removed from clean routes, including demo routes. Legacy `.html` paths redirect to their clean route.
- Public pages receive canonical, robots, Open Graph and Twitter-card metadata, plus Organization, WebSite and WebPage JSON-LD. The services page receives an ItemList of 13 specialist service pages. Published project pages receive database-backed titles, descriptions and CreativeWork metadata.
- Service detail routes receive a `Service` entity linked to the shared Organization entity and a three-level Home → Services → detail-page breadcrumb. Organization service area is represented by Kolkata, West Bengal and India; no street address is asserted.
- Public social preview metadata uses the existing local hero poster. No rating, review, award, credential, opening-hours or street-address claims were added.
- Home, about, services, solutions, portfolio, pricing, privacy and terms have distinct titles/descriptions. Project pages use the published project title and summary/description.
- Auth and admin pages are intentionally excluded from structured data and indexing.
- No explicit `noindex,nofollow` or X-Robots blocking is intended on public pages. The admin page’s noindex directive is reinforced by the server.

## Content rendering

The homepage and legal/marketing content are rendered as React from JSON by Next.js. The Node fallback can render the same page content without source HTML. Services has a `noscript` service-description fallback. Portfolio cards and most project-detail body content are rendered by JavaScript from public API responses; project detail title, description, canonical and JSON-LD are server-injected. Search-engine rendering should be monitored in Google Search Console and Bing Webmaster Tools after deployment, especially for portfolio body text.

## Hosting and delivery checks

- Render serves the Node process; Next.js serves the main site, while `server.js` serves APIs, assets, robots, sitemap, redirects and isolated demo pages. No source HTML files are needed.
- Cloudflare may cache or transform responses; purge only relevant stale objects if the live result differs after deployment.
- The audit session previously verified live robots/sitemap endpoints and canonical-host redirects. Local regression tests now repeat the application-level checks.
- A direct media HEAD check in this audit followed `/uploads/<hash>` to Neon Object Storage and then failed DNS resolution for the redirected hostname in the audit environment. This is a delivery risk to independently verify from a public resolver/browser; it is not sufficient evidence by itself that the storage service is down for all users.

## IndexNow readiness

Set the optional `INDEXNOW_KEY` on the Render service. The app serves `/<key>.txt` and notifies IndexNow for published project create/update/delete operations. The key must match `^[A-Za-z0-9-]{8,128}$`. There is no IndexNow dependency or paid API. Verify the key-file response and submissions after deploying with the variable configured.

## Webmaster follow-up

1. Submit `https://www.eaglebytes.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
2. Use each tool’s live URL inspection for `/`, `/services`, `/portfolio`, one published `/project/<slug>`, `/robots.txt` and `/sitemap.xml`.
3. Confirm account/admin pages remain noindex and private pages are not included in the sitemap.
4. Recheck crawl status, structured data and media fetches after Render/Cloudflare deployment; use each tool’s crawl diagnostics rather than inferring indexing from a 200 response.
5. After deployment, run Google and Bing Live URL Inspection for the canonical homepage and a service detail page. Resolve any production robots error from the inspection evidence; do not treat a spoofed user-agent request as proof.
