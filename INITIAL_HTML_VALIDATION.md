# Initial HTML Validation

> **Current status note (18 December 2026):** This records the earlier 8 December validation. A fresh production crawl found no initial-HTML H1 on `/solutions`, `/portfolio`, `/pricing`, `/demo/natural-coffee`, or `/demo/trimurti-dham`. The selected worktree now adds server-rendered headings for these routes and initial links to all nine published fallback projects; the local production build and HTML checks pass, but these changes have not been deployed. See [SEO_AUDIT.md](./SEO_AUDIT.md) for the current baseline.

**Status:** Local production-build checks passed; the live production baseline still has the five heading gaps listed above.
**Date:** 8 December 2026

## Production-build checks

Built with `npm run build`, then served using the Next.js production server. The HTTP checks retrieved document responses directly; they did not execute page JavaScript.

Command:

```powershell
$env:SEO_BASE_URL='http://127.0.0.1:3387'
$env:SEO_PROJECT_SLUG='trimurti-dham'
npm run test:seo:html
```

Result: **Initial HTML checks passed for 21 static routes and one project route.**

An earlier live-site check predates the current five-route H1 findings. It is not evidence that the changes in this worktree are live; production remains unchanged until an approved release is deployed.

The 21 static routes are the eight primary routes (Home, About, Services, Solutions, Portfolio, Pricing, Privacy Policy, Terms of Service) plus 13 specialist service routes. For every route, the test verifies:

- HTTP 200 response.
- Expected page title and description.
- Open Graph and Twitter title/description.
- Canonical URL.
- Exactly one expected H1 inside the initial `main#app`.
- Meaningful main content and at least one internal link.
- Route-specific intro text for custom-rendered pages and specialist service pages.

The sample `/project/trimurti-dham` response also returned HTTP 200 and contained its project H1, description, canonical URL, summary, public description, and internal Portfolio link in initial HTML. The protected project source and prompt fields were absent.

## Hydration comparison

The local integrated browser was used to inspect the pages after their scripts ran:

- Services retained one `Services.` H1 and its introductory copy while adding the seven existing interactive service cards. All 13 specialist-service directory links remained in the DOM.
- Portfolio retained its server-rendered H1, intro, and internal links after hydration.
- The project page retained its server-rendered title, summary, description, and demo link while the media gallery was enhanced.

The local Next-only server does not run the custom Node API. Consequently, its client-side requests for settings, account state, and the Portfolio project list returned errors in the browser; Portfolio displayed its existing error status without removing the SSR heading, intro, or links. This limits local verification of API-backed dynamic content, not the initial-HTML results. The Node API, sitemap, robots, and redirect regression checks are covered separately by `npm run test:seo`.

## Repeatable checks

- `npm run validate:seo-content` validates required metadata and content fields, unique primary/service titles and descriptions, and internal links in the SEO route data.
- `npm run test:seo` includes the SEO content validator and exercises the existing Node SEO/API regression suite.
- `npm run test:seo:html` checks built HTTP responses. Set `SEO_BASE_URL` to a running production build; optionally set `SEO_PROJECT_SLUG` to a published project for the dynamic project check.

These checks do not establish Google indexing, ranking changes, Search Console rendering, or field Core Web Vitals. The 18 December production baseline returned HTTP 200 for `/robots.txt`, `/sitemap.xml`, and the database-backed `/api/projects` lookup; those checks must be repeated after deployment. The live sitemap includes project URLs without `lastmod`.
