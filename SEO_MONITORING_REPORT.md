# Eaglebytes Organic Search Monitoring Report

**Baseline date:** 18 December 2026 (IST)
**Site:** https://www.eaglebytes.in
**Reporting status:** Technical HTTP crawl completed; Search Console and Analytics properties were not available for inspection.
**Deployment:** Production release completed on 19 December 2026 (IST); commit `4d433cb978f1593ea6555738d7f3a508302a49a3` (PR #3).
**Measurement setup:** See [SEO_MEASUREMENT_SETUP.md](./SEO_MEASUREMENT_SETUP.md) for access requirements and repeatable GSC, GA4/GTM, CWV and GEO/AEO baseline procedures.

## Post-deployment technical baseline

| Measure | Current result | Status / next source |
|---|---|---|
| Sitemap URLs | 41 live URLs: 8 core, 13 service, 10 demo, 10 project | Direct post-deployment crawl; recheck after future releases |
| Sitemap route status | 41/41 returned HTTP 200 | HTTP crawl |
| Titles | Present and unique across listed routes | Production response audit |
| Description and canonical | Present across listed routes | Production response audit |
| Initial-HTML headings and portfolio links | 21 static routes and one project route passed production HTML checks; five affected headings are present | `npm run test:seo:html` against production; post-deploy crawl |
| Sitemap `<lastmod>` | 31 source-backed dates; 10 project entries remain undated | Sitemap parsed as XML; no project dates invented |
| Private HTML indexing | Four routes are crawlable and still return `noindex` | `robots.txt` keeps `/api/` disallowed |
| Canonical and route status | 41/41 sitemap routes return HTTP 200; canonicals match after URI normalization | Direct production crawl |
| Database connectivity | Read-only project lookup returned HTTP 200 | `GET /api/projects/trimurti-dham` |
| Search Console impressions / clicks | Not available | Search Console property access required |
| Organic sessions / landing pages | Not available | Analytics property access required |
| Keyword positions by India / city | Not available | Search Console query data or approved rank tracking required |
| Indexed / excluded pages | Not available | Search Console Page indexing and URL Inspection required |
| Core Web Vitals | No current field data collected in this pass | Search Console CWV report or PageSpeed Insights |
| AI search citations | Not measured | No standardized universal AI visibility metric |
| Qualified organic leads | Not measurable from available reporting | Source attribution and qualification status are not present in the supplied report |

On 19 December 2026, an unauthenticated PageSpeed Insights API attempt returned HTTP 429. No PageSpeed result was produced; retry using the PSI web UI and record the returned data. GSC/GA4 access was not available, so search visibility and analytics receipt remain unmeasured.

Before deployment, all 31 dated sitemap entries used `2018-10-20`, four noindex routes were blocked in `robots.txt`, and five indexable routes lacked an initial-HTML H1. Those technical issues were corrected and verified in production; ranking, indexing and traffic outcomes have not been measured.

The codebase contains consent-gated events for `form_start`, `form_submit`, `generate_lead`, and phone, email and WhatsApp interactions. This is source-level evidence only; it does not confirm event receipt, organic attribution or lead qualification.

## Monthly reporting template

Use the same date range and filters each month. Record property, timezone, consent limitations and any tracking changes alongside the figures.

| KPI | This period | Previous period | Data source / notes |
|---|---:|---:|---|
| India organic clicks | Not supplied | Not supplied | Search Console Performance |
| India organic impressions | Not supplied | Not supplied | Search Console Performance |
| Organic CTR | Not supplied | Not supplied | Clicks / impressions |
| Average position by query/page | Not supplied | Not supplied | Search Console; directional average, not a fixed rank |
| Organic sessions by landing page | Not supplied | Not supplied | Analytics; report consent-related gaps |
| Organic form submissions | Not supplied | Not supplied | Analytics event plus stored enquiry reconciliation |
| Organic call / WhatsApp clicks | Not supplied | Not supplied | Analytics event; click is not a completed conversation |
| Qualified organic enquiries | Not supplied | Not supplied | Requires an approved qualification process and source attribution |
| Indexed / excluded canonical URLs | Not supplied | Not supplied | Search Console Page indexing and URL Inspection |
| Mobile / desktop field CWV | Not supplied | Not supplied | Search Console CWV or PageSpeed Insights |
| AI answer citations observed | Not supplied | Not supplied | Manual sample only; include queries, date, engine and linked source |

Do not treat a click, call-button activation or WhatsApp launch as a qualified lead. Do not send names, email addresses, phone numbers, project descriptions or other form values to analytics.

## Recommended cadence

- **Weekly:** check sitemap/robots HTTP status, canonical host, unexpected 4xx/5xx on listed routes, and form/API health without submitting real leads.
- **Monthly:** export Search Console clicks, impressions, CTR and average position by India query and landing page; review index coverage, organic landing sessions and recorded conversions.
- **Monthly:** group query data by the existing national service pages and Kolkata identity. Do not create a location page unless evidence supports distinct useful content and real service relevance.
- **Quarterly:** review mobile and desktop CWV from field data, then test representative service and project routes with PageSpeed Insights or Lighthouse.
- **Quarterly, optional:** run the same small, documented set of relevant questions across AI search products and record citations. Treat the results as an anecdotal sample, not a ranking report.
- **After future releases:** re-run the HTTP and initial-HTML checks, inspect key URLs in Search Console, and submit the canonical sitemap for recrawl.

## Access and implementation gaps

1. Provide Search Console access for the verified `www.eaglebytes.in` property.
2. Provide read-only Analytics access and confirm which consented events are received.
3. Decide whether lead-source attribution can be captured with an approved privacy notice and data-retention policy; it is not implemented by this report.
4. Establish who marks an enquiry as qualified and how that status is reconciled with organic landing-source data.
5. Search Console and Analytics access are still needed to measure indexing, organic performance and qualified leads; deployment alone does not establish those outcomes.

## Reference guidance

- [Search Console Performance report](https://support.google.com/webmasters/answer/7576553)
- [Search Console Page indexing report](https://support.google.com/webmasters/answer/7440203)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Google Core Web Vitals](https://web.dev/articles/vitals)
- [Google guidance for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google Trends](https://trends.google.com/trends/)
