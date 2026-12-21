# EagleBytes SEO / AEO / GEO Memory

## Baseline
- Memory date: 2026-12-21
- Repository baseline commit: `8b204517ba75887054d7091fb7bfc0582696f32c`
- Repository: EagleBytes Next.js application
- Canonical site: https://www.eaglebytes.in
- Brand/contact: EagleBytes | Kolkata, West Bengal, India | +91 89101 56533 | hello@eaglebytes.in

## Audit Findings: Before vs. After

| Area | Before | After |
|---|---|---|
| Robots / AI crawlers | Global allow plus API block; no static AI-bot groups | Public crawl allowed; API blocked; named AI bot access remains globally allowed; llms.txt linked in sitemap flow |
| Sitemap | Dynamic Node endpoint existed; no public static file | Dynamic `/sitemap.xml` preserved for Vercel; public static file intentionally omitted to prevent preemption |
| llms.txt | Present with core brand and service URLs | Expanded with buyer questions, scope, timeline and support topics |
| JSON-LD | Organization, WebSite, WebPage, Service, Breadcrumbs existed; no service FAQ or reusable LocalBusiness component | Reusable `SeoSchema.jsx`, ProfessionalService/LocalBusiness, FAQPage and Breadcrumb/Service schemas added |
| Weak trust copy | Service page contained a negative case-study disclaimer | Replaced with truthful scope, stack, milestone and support language |
| Analytics | Consent-gated allow-list existed; only wildcard route tracking was partially incomplete | Allow-list includes form, lead, CTA, phone, WhatsApp, email, portfolio, service, solution and pricing events |
| Security | Vercel referrer policy was `same-origin` | Updated to `strict-origin-when-cross-origin`; existing no-sniff/no-store protections preserved |

## Completed Optimizations
- `app/[[...slug]]/page.jsx`: shared SEO metadata overrides and reusable schema integration.
- `components/SeoSchema.jsx`: Organization, ProfessionalService/LocalBusiness, WebSite, WebPage, Service, BreadcrumbList and FAQPage builders.
- `components/ServiceLanding.jsx`: concrete capability/delivery trust copy.
- `server.js`: dynamic sitemap/robots/llms serving, LocalBusiness and FAQ schema injection, live HTML SEO fallbacks, H1 and internal-link hardening.
- `public/robots.txt`: public crawl allow and `/api/` block.
- `public/llms.txt`: core brand, services, contact and buyer FAQ topics.
- `public/analytics.js`: consent-aware allow-listed analytics and PII-safe event calls.
- `vercel.json`: stronger Referrer-Policy header.
- `public/favicon.svg`: favicon/logo schema asset exists.

## Validation
- `npm run validate:seo-content`: PASS
- `npm run test:seo`: PASS
- `npm run test:seo:html`: PASS, 31 sitemap routes checked
- `npm run build`: PASS

## Post-Deploy Verification — 2026-12-21
- Deployed commit: `5fd09a528661b88d3e28afb8ba7e4f36465de6f7` (`5fd09a5`).
- Local `HEAD` matches the deployed commit. `git status` contains pre-existing unrelated changes; `public/favicon.svg` is tracked.
- Live responses: `/`, `/pricing`, `/services/website-design-development`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/favicon.svg` all returned HTTP 200. The favicon response was `image/svg+xml`.
- The homepage, pricing page, and selected service page each returned exactly one H1, unique title/description values, and the expected canonical `https://www.eaglebytes.in` URL.
- JSON-LD parsed successfully on all three pages. Organization, ProfessionalService (LocalBusiness subtype), WebSite and WebPage were present sitewide; BreadcrumbList was present on pricing and service; Service and FAQPage were present on service. The two service FAQ entries matched the source data and visible FAQ text.
- All three pages returned `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: DENY`.
- Live sitemap contained 41 unique absolute canonical HTTPS URLs. No non-canonical hosts, test/staging/preview URLs, or admin/account/login/register/API routes were found.
- The live metadata length audit found homepage, pricing, and service description/title exceptions; these were corrected in the local follow-up pass below. The corrections have not yet been deployed.

## Metadata Length Follow-up — 2026-12-21
- Updated metadata overrides and service descriptions so every indexable core route and service route checked has a 50–60 character title and a 145–160 character description.
- Core routes `/`, `/about`, `/services`, `/solutions`, `/portfolio`, `/pricing`, `/privacy-policy`, and `/terms-of-service`: PASS.
- All 13 `/services/*` routes: PASS, including the previously inspected website design service.
- Validation after edits: `npm run validate:seo-content` PASS; `npm run test:seo` PASS; `npm run build` PASS.
- Changes are local and await selective staging, commit, push, and production deployment.

## Manual Pending Items
- Submit `/sitemap.xml` in Google Search Console and verify canonical www property.
- Validate Organization, LocalBusiness, Service and FAQ rich results using Google Rich Results Test.
- Run PageSpeed Insights for home, portfolio, pricing and representative service routes.
- Create and verify Google Business Profile details and consistent NAP data.
- Add real, approved client case studies or testimonials only when evidence and consent exist.
- Configure GA4/GTM measurement IDs and Meta Pixel only if approved.
- Create Google Ads campaigns and negative-keyword lists after conversion tracking validation.

## Monthly Target Keywords
- website development company Kolkata
- web design agency Kolkata
- custom software development Kolkata
- CRM software development India
- healthcare software development India
- hospital management software India
- AI automation agency Kolkata
- digital marketing agency Kolkata
- SEO services Kolkata
- ecommerce website development India
- mobile app development Kolkata
- 3D website design India

## Buyer FAQ Queries
- How much does a website cost in Kolkata?
- How long does custom software development take?
- Can EagleBytes redesign an existing website without losing search visibility?
- Can EagleBytes move spreadsheet data into a CRM?
- Does EagleBytes claim healthcare or hospital compliance certifications?
- What is included in EagleBytes website and software pricing?
- Can EagleBytes automate leads, WhatsApp, email or internal workflows?
- What support and handover is included after launch?
