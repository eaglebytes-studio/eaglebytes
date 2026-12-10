# EagleBytes project status

## Final H1 production release checkpoint — 10 December 2026

### Release and deployment

- **PASS:** PR [#2](https://github.com/eaglebytes-studio/eaglebytes/pull/2) was merged through GitHub into `main`.
- **PASS:** Merge commit: `47c2fa41a90443023732c08ae4f2232eb6417f26`.
- **PASS:** The PR diff contains only the six approved files: `PROJECT_STATUS.md`, `app/project/[slug]/page.jsx`, `components/SitePage.jsx`, `components/SitePageEffects.jsx`, `scripts/seo-smoke-test.js`, and `server.js`.
- **PASS:** GitHub reports no branch protection on `main`; no required human review or required status check was configured. The reported Vercel and Vercel Preview Comments checks passed on the final PR head.
- **PASS:** The active Vercel production deployment is `dpl_C1LzHVixDVipNEzn7ELmZBWyLpxZ`, URL `https://eaglebytes-a658c2etg-aarovia1.vercel.app`, target production, state READY. Build logs identify GitHub source `eaglebytes-studio/eaglebytes`, branch `main`, commit `47c2fa4`.
- **PASS:** The canonical domain `https://www.eaglebytes.in/` serves this deployment. Apex `https://eaglebytes.in/` redirects permanently with HTTP 308 to the canonical URL.
- **PASS:** The pre-release rollback snapshot remains the earlier READY production deployment `dpl_GsTgs9jorz5vxUqxna7ZgeXAKC5Q`, SHA `ef7f0afae08b6d6fd019c6975721970bd6bb95f7`. It was not used.

### Release validation

- **PASS:** `npm run test:seo`.
- **PASS:** `npm run build`.
- **PASS:** JavaScript syntax checks for `server.js` and `scripts/seo-smoke-test.js`.
- **PASS:** `git diff --check` for the merged PR.
- **PASS:** The existing production verifier completed successfully: homepage 200, apex redirect, robots policy, valid sitemap, exactly 41 URLs, 13 service pages, 10 demo pages, 10 published project pages, canonical URLs, and project initial HTML.
- **PASS:** Live project H1 result: **10/10 PASS**, with exactly one meaningful server-rendered H1 per published project.
- **PASS:** Representative production project rendering was checked at desktop (1440x900), tablet (768x1024), and mobile (390x844) widths. The actual Velluto project content rendered with one H1 and no horizontal overflow; the page retained request/demo CTAs.
- **PASS:** The live project API returned all 10 expected published slugs.
- **PASS:** The 10 project media objects (3 images and 7 videos) returned HTTP 200 with expected MIME types when tested through a temporary test-only DNS override. Public DNS resolves the media origin successfully. The machine's default resolver still returns REFUSED, and browser requests in this environment can therefore fail locally; no production DNS, storage, environment, URL, or code change was made.
- **PASS:** Existing enquiry/quote CTAs and the project demo link remain available. No real production enquiry was submitted and no analytics event was fabricated.
- **PASS:** The PR did not change IndexNow code or configuration. Existing IndexNow integration remains unchanged.
- **PENDING:** IndexNow runtime key/submission acceptance remains unverified.
- **PENDING:** Google and Bing indexing outcomes remain unverified.
- **PENDING:** Production form persistence and GA4/GTM event receipt remain unverified because no real enquiry or analytics event was submitted.
- **PENDING:** Full per-project visual review remains limited to a representative project; automated route checks cover all project pages.

### Remaining blockers

- No release blocker remains for the approved H1 fix.
- Local DNS REFUSED is an environment-specific resolver limitation, not a demonstrated production media failure.
- Production lead persistence, consent-safe GA4 conversion receipt, IndexNow runtime acceptance, and search-engine indexing require separate owner/platform verification.
- Neon quota and database availability remain a separate operational risk; the current production API and project pages are available.

### Advanced SEO implementation plan

The separate `feat/advanced-seo` branch contains the gap analysis and is not merged or deployed. Its next phase covers LLM SEO, GEO, AEO, AI crawler accessibility, optional `llms.txt`, semantic and entity SEO, commercial keyword optimization, service FAQs, evidence-backed portfolio case studies, local SEO, organic lead generation, GA4 conversion tracking, IndexNow runtime verification, and Google/Bing indexing verification. Implementation will remain gated on approved evidence and will not use fabricated rankings, citations, reviews, outcomes, or paid services.

## Production recovery checkpoint — 9 December 2026

### Current release and production identity

- PR [#2](https://github.com/eaglebytes-studio/eaglebytes/pull/2) is still OPEN from `fix/project-page-h1` to `main`, at head `d2ef48668f6ab1c4931adfd92f3435f14ebabf16`. GitHub reports MERGEABLE. Vercel and Vercel Preview Comments checks both pass; no approving review is recorded. No merge or deployment was performed.
- The PR currently changes six files: `PROJECT_STATUS.md`, `app/project/[slug]/page.jsx`, `components/SitePage.jsx`, `components/SitePageEffects.jsx`, `scripts/seo-smoke-test.js`, and `server.js`.
- The current Vercel production deployment is `dpl_GsTgs9jorz5vxUqxna7ZgeXAKC5Q`, URL `https://eaglebytes-o31yjv9x3-aarovia1.vercel.app/`, status READY, target production, source Git, branch `main`, SHA `ef7f0afae08b6d6fd019c6975721970bd6bb95f7`, created 2026-12-08 21:07:04 +05:30. The `www.eaglebytes.in` and apex aliases resolve to this deployment. Its `gitDirty` marker is absent. Inspecting the canonical URL resolves to the same deployment.
- The recorded earlier production rollback reference is `dpl_DXfMPQGzG372HSR6J7yfqbEJ322t` (`https://eaglebytes-l4f1a689e-aarovia1.vercel.app/`), READY/production, branch `deploy/render-neon-r2`, SHA `37f92491fc41f292733fe50d782d790c0b2d0952`, with `gitDirty=1`. Refresh the rollback snapshot immediately before any separately approved release. No rollback was performed.
- A read-only Vercel environment-name listing confirmed that `MEDIA_PUBLIC_URL` is configured for production. Its value and all other secret values were not requested or read.

### Live production verification

- **PASS:** Homepage HTTP 200, canonical host correct, one H1, three valid JSON-LD blocks, and three visible contact/request CTAs.
- **PASS:** Apex redirects permanently to `https://www.eaglebytes.in/` with HTTP 308.
- **PASS:** `/robots.txt` returns HTTP 200 and permits general crawling while disallowing `/api/`, `/admin`, `/account`, `/login`, and `/register`.
- **PASS:** `/sitemap.xml` is valid XML with exactly 41 unique canonical URLs: 21 static URLs, 10 demo URLs, and 10 published project URLs. The expected inventory is preserved; `/api/projects` returns the 10 eligible published projects.
- **PASS:** All 13 service pages and all 10 demo pages return HTTP 200.
- **FAIL:** All 10 published project pages return HTTP 200 with correct self-canonicals and no accidental `noindex`, but **0/10 have a meaningful H1 in initial server-rendered HTML**. Each has four valid JSON-LD blocks. The existing production verifier passed the sitemap/API inventory assertions and then failed at `/project/velluto-soft-serve`: no non-empty initial-HTML H1. The H1 fix is not in the active production deployment.
- **PASS:** Homepage and a representative project page were visually checked against the local production build at desktop, tablet, and mobile widths. Project media rendered after correcting the local test setup. No layout overflow or clipping was observed. This is not a per-page visual check of all 10 projects.
- **PENDING:** During the local visual run, the Next.js server logged `ECONNRESET` while proxying `/api/site-settings` and `/api/projects` to production. The public endpoints were checked independently; dynamic local proxy behavior was not verified, and screenshots used available fallback content.
- **PENDING:** The homepage exposes request/contact CTAs, but no production enquiry was submitted. Its initial HTML has no `<form>` element; form behavior, lead persistence, and analytics receipt were not tested. No conversion event was generated.
- **PENDING:** IndexNow runtime key/submission acceptance and Google/Bing indexing outcomes remain unverified.

### Media DNS and delivery investigation

- The media hostname found in production configuration and upload redirects is `br-dawn-smoke-bbm2orxk.storage.c-15.us-east-1.aws.neon.tech`. Its authoritative CNAME points to `storage.c-15.us-east-1.aws.neon.tech`; the storage-zone authorities return three A records and no AAAA record. Public recursive resolvers and the authoritative DNS respond successfully. This environment's default resolver returns **REFUSED**, not NXDOMAIN.
- Production `/uploads/...` redirects to the Neon storage hostname without a signed query string. Production CSP permits the media origin. TLS certificate validation succeeds; the sampled object returns HTTP 200 with the expected image MIME type. All 10 project media objects tested (3 images, 7 videos) returned HTTP 200. The tested storage CORS response permits the request origin.
- Project media uses ordinary image/video elements rather than Next.js image optimization. No production media/DNS failure was reproduced. Available Vercel logs included three error-level `/api/projects` request records with HTTP 200; their messages were not classified as media/DNS errors. Vercel build logs show a successful build, with a Node engine-range warning.
- **Root cause of the observed local media failure:** the machine's resolver refuses the Neon hostname; the first local build also lacked `MEDIA_PUBLIC_URL`, so its generated CSP did not permit the media origin. With the production media origin present in the local build and a temporary, test-only Chromium hostname mapping, the media rendered at the checked viewports without a resource or certificate error. No DNS, Vercel, Neon, database, or production configuration change is indicated.
- **Recovery decision:** no corrective production patch is justified by current evidence. Existing project art appears when a project has no media, and video elements have a poster fallback; image elements do not have a dedicated load-error fallback. If a real production/user-network failure is later confirmed, consider a zero-cost image fallback to existing local artwork or a same-origin media path, after isolating its cause. No media assets or database records were modified.

### Validation, blockers, and next action

- **PASS:** `npm run test:seo`, `npm run build`, `node --check server.js`, `node --check scripts/seo-smoke-test.js`, and `git diff --check`.
- **FAIL:** Existing live production SEO verifier, specifically the missing project H1 described above. No automatic rollback was attempted.
- **BLOCKED:** Production release remains behind the separate merge/deployment approval boundary. Although the PR is mergeable and its reported checks pass, the live H1 requirement is not satisfied until an approved merge is deployed and the production verifier passes.
- **PENDING:** Keep the next LLM SEO/GEO/AEO implementation phase gated until the H1 fix is deployed through Git integration and verified in production. No feature branch or implementation for that phase was created here.
- This checkpoint was updated only in the isolated worktree. It was not committed or pushed. The original dirty worktree was not modified; no merge, deployment, rollback, DNS/settings change, or production enquiry occurred.

## Production platform verification — 9 December 2026, 20:51 +05:30

### Actual production platform and rollback snapshot

- DNS: `www.eaglebytes.in` is a CNAME to `2a56bded9ec75cf8.vercel-dns-017.com`; `eaglebytes.in` resolves to `216.198.79.1`. Nameservers are `ns33.domaincontrol.com` and `ns34.domaincontrol.com`. No DNS records were changed.
- HTTPS `www.eaglebytes.in` responds with `Server: Vercel`, `X-Vercel-Id`, and `X-Vercel-Cache`; the apex redirects to `https://www.eaglebytes.in/` with HTTP 308. This establishes Vercel as the current canonical-domain serving platform, not Render.
- Vercel project `eaglebytes` is linked to `eaglebytes-studio/eaglebytes`, root `.`, production branch `main`. The current READY production deployment is `dpl_GsTgs9jorz5vxUqxna7ZgeXAKC5Q` (`https://eaglebytes-o31yjv9x3-aarovia1.vercel.app`), source `git`, ref `main`, SHA `ef7f0afae08b6d6fd019c6975721970bd6bb95f7`, created 2026-12-08 21:07:04 +05:30, with no dirty marker. A merge of PR #2 into `main` will update this Vercel project's production branch; no deployment was triggered during this review.
- `render.yaml` describes a free Render web service, but its dashboard auto-deploy setting was not accessible. No Render deployment workflow was found in the repository. Do not treat Render as the canonical production platform or assume a merge independently triggers a Render deployment.
- Pre-release rollback target to refresh immediately before any separately approved merge: current production deployment `dpl_GsTgs9jorz5vxUqxna7ZgeXAKC5Q`. If rollback is explicitly approved after release, use that saved deployment in Vercel; do not make a CLI/dirty-worktree deployment.

### H1 release gate and production checks

- PR [#2](https://github.com/eaglebytes-studio/eaglebytes/pull/2) is OPEN from `fix/project-page-h1`, head `ea45bf64425c501bb0208f8e1153efe7ffcde999`. GitHub reports `MERGEABLE` / `CLEAN`; Vercel and Vercel Preview Comments passed. Six PR files are the project page/data handoff, shared page/effect components, Node fallback renderer, SEO smoke assertion and this status file. No merge occurred.
- Production `/project/velluto-soft-serve` currently returns HTTP 200 and the correct canonical, but **zero H1 elements**. The fix is therefore not production-verified and is still required.
- Local built Next.js initial HTML for that route returned HTTP 200 with exactly one visible server-rendered `Velluto Soft Serve` H1 and the expected canonical. The Vercel preview requires login, so its protected response was not used as content evidence.
- Production `/sitemap.xml` returned HTTP 200 with 41 unique URLs, including all 13 service pages. `/robots.txt` returned HTTP 200. All 13 production service routes returned HTTP 200 with one H1 and the matching canonical.
- `npm run test:seo`, `npm run build`, `node --check server.js`, `node --check scripts/seo-smoke-test.js`, and `git diff origin/main...HEAD --check` passed.
- Desktop/mobile visual inspection was attempted, but the integrated browser connection timed out. No CSS or responsive rules changed, but visual regression is **not verified**.
- The original worktree is preserved at branch `deploy/render-neon-r2`, HEAD `37f92491fc41f292733fe50d782d790c0b2d0952`, with 28 pre-existing status entries and nothing staged.

### Advanced AI SEO phase is gated

Do not create the separate AI SEO plan/branch or implement additional features until the H1 fix has been merged through the approved process and production H1 verification passes. The later audit should assess optional `llms.txt` (without implying ranking/citation guarantees), entity consistency, service answer content, evidence-backed case studies, commercial keyword mapping, internal links, lead funnel measurement, consent-safe GA4/AI referral measurement, IndexNow runtime and eligibility for local SEO. No paid services, fabricated claims, reviews, backlinks, DNS or hosting changes are approved.

## Safe release review checkpoint — 9 December 2026

PR [#2](https://github.com/eaglebytes-studio/eaglebytes/pull/2) is open from `fix/project-page-h1` to `main`. The previously reviewed revision was mergeable with no conflicts and both reported GitHub checks passed. This follow-up adds the missing Next.js SSR data handoff discovered during local integration testing; GitHub checks must pass again on the final pushed revision before merge. No merge or deployment was performed during this review.

The original worktree remains untouched at `37f92491fc41f292733fe50d782d790c0b2d0952`, with its 28 pre-existing status entries. The isolated release branch contains the only changes for this fix.

### Verified behavior

- Production `/sitemap.xml`: HTTP 200, valid XML, 41 unique URLs, including all 13 service routes. Production `/robots.txt`: HTTP 200, permits general crawling and disallows API/admin/account/login/register paths.
- All 13 production service detail routes returned HTTP 200 with exactly one initial-HTML H1, one canonical, and title/description metadata.
- The corrected built Next.js project route was checked locally against the public project API: `/project/velluto-soft-serve` returned HTTP 200 with exactly one server-rendered H1 (`Velluto Soft Serve`) and the expected canonical. `npm run test:seo`, `npm run build`, JavaScript syntax checks, and `git diff --check` passed after the SSR data handoff correction.
- The Vercel PR preview deployment is protected by Vercel login; its login HTML is not valid evidence for route content, and no protection bypass was attempted.
- Current production is Vercel project `eaglebytes`, root `.`, GitHub-linked with production branch `main`. At review time its READY production deployment was `dpl_GsTgs9jorz5vxUqxna7ZgeXAKC5Q`, source `git`, ref `main`, SHA `ef7f0afae08b6d6fd019c6975721970bd6bb95f7`.

### SEO, GEO/AEO, crawler and lead-generation audit

| Area | Status | Evidence / limitation |
|---|---|---|
| Technical SEO and structured data | Implemented; live endpoint checks passed | Canonicals, titles/descriptions, sitemap, robots, Open Graph/Twitter, Organization/WebSite/WebPage, BreadcrumbList and service JSON-LD exist. Production sitemap has 41 unique URLs. Search-engine indexing outcomes still require Search Console/Bing verification. |
| GEO / AEO foundations | Partially implemented | Useful public service/project content, FAQs on service pages, one H1 per service route, and structured entities are present. No verified generative-search citations, answer-engine visibility or outcome measurement is available. |
| AI crawler accessibility | Partially implemented | `robots.txt` currently allows all user agents generally; no crawler-specific policies were found. `/llms.txt` returned 404. Actual access by named AI crawlers has not been independently verified. |
| Organic lead generation | Partially implemented | Public enquiry form and phone/email/WhatsApp CTAs exist; analytics event names are consent-gated. Enquiries require database persistence and appear in Admin rather than being emailed. Production lead persistence and GTM/GA4 event receipt have not been tested; no production form was submitted. |
| IndexNow | Implemented, runtime pending verification | Optional key validation, key-file route and project create/update/delete notification code exist. Whether a valid production key is configured and submissions are accepted remains unverified. |

### Deployment and rollback readiness

The repository's `render.yaml` describes a free Render web service but does not explicitly set `autoDeploy`; no GitHub Actions workflow for Render deployment was found. Render's dashboard connection and auto-deploy setting cannot be established from this repository inspection, so do not assume merging this PR triggers a Render production deployment. Vercel is confirmed GitHub-linked to `main`; its PR preview checks passed on the prior PR revision. Confirm the final revision's checks and current production target immediately before any separately approved merge.

For a future approved release, record the then-current READY production deployment ID/URL and SHA immediately before merge. Verify the resulting Git deployment source/ref/SHA and run the live sitemap, project-page and robots verifier. If rollback is explicitly approved, use the saved pre-release deployment through the hosting dashboard; do not use a dirty-worktree or CLI deployment. No DNS, Cloudflare, Render, Neon, IndexNow, secrets or paid-service settings were changed.

## Project-page H1 checkpoint — 9 December 2026

Production verification identified that public project pages could return initial HTML without a server-rendered H1. The Next.js project route now retains published-project metadata through a static fallback when the project API is unavailable, and the Node.js project renderer now injects the project title as an H1 into initial HTML. This keeps project titles visible in no-script/initial HTML while preserving existing client-side project media and access behavior.

Validation completed in the isolated release worktree:

- `npm run test:seo` passed, including the server-rendered project H1 assertion.
- `npm run build` passed.
- `node --check server.js` passed.
- `node --check scripts/seo-smoke-test.js` passed.
- `git diff --check` passed.

The live production H1 verifier still requires a GitHub pull request and the separate approved deployment process. Sitemap, robots.txt, service routes and existing IndexNow behavior were not changed by this fix. The original dirty worktree was not modified.

## Current implementation phase — 2 December 2026

### Page migration — 7 December 2026

The Eaglebytes site pages are rendered by Next.js from `content/site-pages.json`, and service detail pages are rendered from `service-pages.json`. The ten project previews are converted to JSON under `app/demo/content/` and rendered by the Node.js handler, retaining their sandbox policy and static assets. All 36 checked-in `.html` files were removed. The Node fallback and SEO smoke test now use the JSON sources.

The latest user-reported Bing Webmaster Tools Live URL Inspection confirms the production homepage is indexable and no longer reports the previous robots.txt restriction. The pre-release production crawl returned HTTP 200 for all 39 listed URLs. It found an outdated 167-character homepage description, six demo pages missing descriptions, short or overlong demo descriptions, and short project/service descriptions. This metadata-only release replaces the homepage title/description with the approved copy, adds or refines unique page descriptions, and keeps rendered Open Graph, Twitter and WebPage descriptions synchronized. Canonical URLs and robots.txt, sitemap, IndexNow, DNS and Cloudflare configuration are preserved. No paid services, hosting upgrades or configuration changes are involved.

The homepage production metadata before this change was:

- Title: `Eaglebytes – Web design and development studio`
- Description: `Eaglebytes is a Kolkata website development and digital studio building custom websites, CRM software, AI automation and digital marketing for businesses across India.` (167 characters)
- Exactly one description tag was present. The mismatch with the approved title/description was the remaining reported SEO/GEO issue.

**Validation for this release:** `npm run generate:service-pages` and `npm run test:seo` passed. The smoke test checks unique descriptions and Open Graph/Twitter/WebPage synchronization across all 39 sitemap-page fixtures (including all services, demos and published-project examples), plus a dynamic project case. The static source audit passed, and `git diff --check` passed with line-ending warnings only. The pre-release production crawl returned HTTP 200 for all 39 sitemap URLs; the homepage metadata recorded above is the production baseline before this release.

The SEO/content and lead-generation release was deployed to Render as commit `7287382` on 1 December 2026. Production HTTP checks passed for the homepage, robots.txt, sitemap, all 13 service pages and public assets. Private-page noindex/no-store headers and unauthenticated admin API protection also passed.

- Added 13 static service pages with distinct titles/descriptions, visible scoped content, FAQs, canonical URLs, Service/Breadcrumb structured data, sitemap entries and links from `/services`.
- Strengthened shared Organization/WebSite/WebPage metadata and social preview tags without inventing a street address, reviews, credentials or outcomes.
- Added allow-listed analytics interaction events that remain disabled until optional analytics consent. Events contain no form field values. Actual GTM/GA4 collection still requires production verification and suitable container triggers.
- Added a hidden contact anti-spam field. When enquiry storage fails, the API returns HTTP 503 and the form explicitly offers email; it cannot guarantee durable lead capture while Neon is unavailable.
- Updated privacy disclosure and provided keyword mapping, content calendar, SEO implementation, SEM-readiness, lead-generation and deployment documents. Calendar and campaign plans are proposals, not published content or active ads.
- `npm run generate:service-pages` and `npm run test:seo` pass locally. Tests include all service routes/metadata/schema/sitemap links, consent gating, anti-spam behavior, database-outage contact handling and the existing SEO/media regressions.

**Still blocked or unverified:** Neon quota must be resolved before safely adding CRM fields, source attribution, durable deduplication or database-backed blog publishing. No schema migration was run. No Ads campaign/spend, paid service, GTM publish or DNS change was made. Google Live URL Inspection remains unverified. Bing inspection confirmation above is user-reported; simulated user-agent tests are not proof of crawler access.

See [SEO_IMPLEMENTATION_REPORT.md](./SEO_IMPLEMENTATION_REPORT.md), [KEYWORD_MAPPING.md](./KEYWORD_MAPPING.md), [CONTENT_CALENDAR.md](./CONTENT_CALENDAR.md), [SEM_CAMPAIGN_PLAN.md](./SEM_CAMPAIGN_PLAN.md), [LEAD_GENERATION_REPORT.md](./LEAD_GENERATION_REPORT.md) and [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md).

## Release status

Commit `d776ade` (“Optimize video delivery and technical SEO”) was pushed to `deploy/render-neon-r2`; production serves the new hashed hero and optimized assets. The release preserves the existing branding, admin/CRM, forms, analytics consent behavior, SEO routes and integrations.

Portfolio cards now use Eaglebytes-hosted images and video posters from each linked demo, avoiding failed Neon Storage cover URLs while keeping the saved project media unchanged. Velluto and Tavola use local demo images; other demos use their generated local WebP posters. `npm run test:seo`, JavaScript syntax checks and `git diff --check` passed for this change.

Project access now includes subscriber-gated text downloads for source code and prompts. Admins can attach one private ZIP archive per project (10 MiB maximum); archives are stored in the existing database and are never extracted or executed. This uses existing infrastructure only, but uploaded ZIPs consume the database's available storage quota. Smoke tests cover upload authorization, ZIP validation, subscriber gating and download responses.

With the user's approval, Cache-Control metadata was updated on seven public Neon video objects. Their Content-Length, MIME type and sampled byte ranges were verified unchanged. No database rows/schema or source video bytes were modified, and no Neon media derivatives were uploaded.

The application uses Next.js for the main website and a Node.js HTTP server for APIs, local database access, static assets and isolated project previews. Main page content and demo markup are stored as JSON; no standalone HTML source pages are required. Production uses Neon PostgreSQL and Neon Object Storage on Render, with local SQLite as a fallback and Cloudflare in front of Render.

## SEO and performance implementation

- robots.txt rules allow public pages and assets; admin, account, login and registration retain noindex/no-store protection. The latest user-reported Bing Live URL Inspection confirms homepage indexability and no longer reports a robots block.
- `/robots.txt` and `/sitemap.xml` are served by the Node server. HTTPS `www.eaglebytes.in` is canonical, and sitemap generation includes static pages and published project URLs when the database is available.
- Public pages and project pages retain titles, descriptions, Open Graph metadata, canonical URLs and JSON-LD. This local phase adds specialist service-page metadata. Optional IndexNow support uses the `INDEXNOW_KEY` environment variable.
- Portfolio video sources are deferred; WebP posters load first; responsive hashed variants initialize on viewport proximity/interaction. Reduced-motion/data-saving and one-active-video behavior are supported.
- The original hero and Neon source videos remain preserved. The built-in server delivers versioned local assets with immutable caching, validators and byte ranges, and compresses suitable text resources. MP4 is not compressed.
- Future randomized public uploads set immutable Cache-Control metadata. The seven existing public Neon video objects now have one-year immutable caching.
- GTM remains consent-gated. Self-hosted WOFF2 assets replace main-site Google Fonts stylesheet requests.

## Validation evidence

- `npm run test:seo`: passed; covers robots/sitemap, public/private metadata, project filtering, consent markup, demo deferral, manifest mapping, gzip, cache validators, ranges and redirects.
- Node syntax checks passed for changed application and tooling scripts. `git diff --check` passed with line-ending warnings only.
- Demo media preparation ran twice with an identical manifest. The inventory parsed as 246 data rows (247 lines including the header), and all 65 checked generated-asset records matched files and sizes.
- Local synthetic-data browser checks: desktop cold load 1,625,176 B with no added portfolio video requests after scrolling; mobile cold load 720,321 B, reaching 2,270,597 B after loading one mobile derivative. Reduced-motion mode initialized no video sources.
- Production Chromium checks after deploy: desktop first-party cold transfer 1,353,151 B with one desktop hero; mobile 336,390 B with one mobile hero. Full scrolling added no bytes, but `/api/projects` returned 500, so production portfolio lazy-loading was not validated.
- Production `/robots.txt` and `/sitemap.xml` returned 200; Googlebot/Bingbot are allowed. `/admin` returned `noindex,nofollow,noarchive` and `no-store`. Hashed media returned one-year immutable caching; an MP4 range request returned 206.
- Seven Neon source objects return the immutable Cache-Control header over HTTP; HEAD and range behavior were verified.

## Production blocker and limitations

`/api/projects` returns HTTP 500 and the live sitemap currently omits dynamic project URLs. A read-only connection using the configured Neon URL failed with PostgreSQL code `53000` and an account/project quota-exceeded message. This strongly suggests Neon quota exhaustion, but Render logs were unavailable to prove the local URL and service failure are identical. `/api/plans` and `/api/me` returned 200.

No paid upgrade was made. Resolve the Neon quota within the existing free-service constraints or retest after the free quota resets, then verify `/api/projects`, published project pages and dynamic sitemap entries. Until then, portfolio presentation and dynamic project SEO are degraded.

The production PageSpeed scores and baseline are user-supplied. No post-deploy Lighthouse score, FCP/LCP/TBT/CLS or safe production form/CRM test is available. The project has no configured build, lint or Lighthouse script.

## Release files

Application/configuration: `server.js`, `render.yaml`, `package.json`, `README.md`; `app/`, `components/`, `content/site-pages.json`, `app/demo/content/`; `public/admin.js`, `public/home.js`, `public/lib.js`, `public/site.js`, `public/site.css`, `public/style.css`. The converted demo content and supporting static assets replace the former HTML source pages.

Tooling: `scripts/optimize-media.js`, `scripts/prepare-demo-media.js`, `scripts/seo-smoke-test.js`.

Generated media: responsive hero derivatives/poster; seven desktop and seven mobile video variants and seven posters; extracted demo MP4s and 35 demo posters; self-hosted Archivo/Space Mono fonts and license text; fallback poster. Exact paths and bytes are in [ASSET_INVENTORY.csv](./ASSET_INVENTORY.csv).

Reports: [PERFORMANCE_REPORT.md](./PERFORMANCE_REPORT.md), [VIDEO_OPTIMIZATION_REPORT.md](./VIDEO_OPTIMIZATION_REPORT.md), [ASSET_INVENTORY.csv](./ASSET_INVENTORY.csv), [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md), and [ROLLBACK_PLAN.md](./ROLLBACK_PLAN.md).

At the time of release commit `d776ade`, the four planning files (`SEO_AUDIT.md`, `KEYWORD_STRATEGY.md`, `CONTENT_PLAN.md`, `LEAD_GENERATION_PLAN.md`) were excluded. This later implementation phase updates those plans and adds the reports listed above; none of these latest changes is in that release.
