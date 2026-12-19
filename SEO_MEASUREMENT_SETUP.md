# Eaglebytes SEO and analytics measurement setup

**Prepared:** 19 December 2026 (IST)
**Site:** https://www.eaglebytes.in
**Production code baseline:** `4d433cb978f1593ea6555738d7f3a508302a49a3`
**Measurement status:** Technical SEO has a measured HTTP baseline. Search Console, GA4 receipt, field Core Web Vitals, query visibility, AI citations and qualified organic leads have not been independently measured.

## Access needed

Please grant named-user access rather than sharing passwords or credentials:

1. **Google Search Console:** access to the verified Domain property `eaglebytes.in`. If no property exists, the DNS administrator must add the TXT verification record; do not change unrelated DNS records.
2. **Google Analytics 4:** Analyst access for read-only baseline exports; Editor access only if event configuration or key-event changes are needed.
3. **Google Tag Manager:** publish access to the container currently referenced by the site (`GTM-T7KT6JZ8`), after confirming it belongs to Eaglebytes. The container ID is present in application defaults; ownership and configured GA4 tags have not been verified.
4. **DNS administrator:** only if Search Console Domain property verification is pending.
5. **Privacy/lead owner:** approval of analytics consent wording, any server-side source attribution, retention, and a process for identifying qualified enquiries.

Never put Razorpay values, Google account passwords, service-account keys, or other credentials in source control, chat, analytics events, or public client configuration. Razorpay setup and subscription testing are outside this SEO measurement work.

## Separate payment track

No Razorpay configuration was changed or requested for this work. The last production environment-variable name check did not find `RAZORPAY_KEY_ID` or `RAZORPAY_KEY_SECRET`; no values were read. The existing server code returns HTTP 503 for subscription creation when those settings are absent. Treat `/api/subscribe` as **not operational / not verified** until the account owner configures the credentials in Vercel's protected production settings and the owner-authorized order, payment, signature-verification and failure/cancel flows have been safely tested. Do not put keys in this repository or analytics.

## Search Console setup

1. Create or select the `eaglebytes.in` **Domain property**. Verify it by adding Google's TXT token at the authoritative DNS provider. If access to DNS is unavailable, the owner can grant access to an existing verified property instead.
2. Confirm the property covers `https://www.eaglebytes.in`; keep the canonical host as `www`. Do not change redirects, canonicals, or DNS during verification.
3. In **Sitemaps**, submit `https://www.eaglebytes.in/sitemap.xml`. Check that it is read successfully and inspect discovered URLs. Do not treat submission or discovery as proof of indexing.
4. In **URL inspection**, test the homepage, one representative service page, `/portfolio`, `/pricing`, `/project/trimurti-dham`, and both demo routes that recently received initial H1s. Record Google's last crawl, indexed/canonical status, and any rendered-page issue. Use “Request indexing” only for the corrected canonical URL when the tool offers it.
5. Capture the first available performance report. Export **Web search**, country **India**, date range and search type with `date`, `page`, `query`, and `device` dimensions. Preserve the export date, property, filters and timezone. Compare identical date windows (initially the latest complete 28 days versus the previous 28 days; use 3 months for a less volatile first view).
6. Export Page indexing and CWV reports separately. Record indexed, not-indexed, and discovered/crawled-but-not-indexed counts with the report date; do not add them up as unique URLs unless the report definitions support it.

**Current GSC baseline:** Not available; no Search Console property/data access was present during this setup. Therefore query impressions/clicks, CTR, position, indexing coverage and crawl errors are **not measured**. Historical backfill may be available if the existing property has data, but it has not been inspected.

## GA4 and GTM setup

1. In Tag Manager, verify container `GTM-T7KT6JZ8` and inspect its workspace for an existing GA4 Google tag. Do not create a duplicate Google tag if one is already publishing to the correct property.
2. The GA4 property owner should provide the web stream's measurement ID to the Tag Manager editor. In the verified container, configure one Google tag for that stream and consent-aware GA4 event tags. Publish only after preview/testing and owner approval.
3. Create **Custom Event** triggers for these emitted event names and map each to a GA4 event tag with the exact same name:

   | Event | Source and meaning |
   |---|---|
   | `form_start` | First interaction with the homepage enquiry form; not a lead |
   | `form_submit` | Enquiry API returned success; do not trigger for validation/storage failures |
   | `generate_lead` | Enquiry was accepted by the existing API; recommended GA4 key event |
   | `phone_click` | Visitor activated a `tel:` link; not a completed call |
   | `whatsapp_click` | Visitor activated a `wa.me` link; not a completed conversation |
   | `email_click` | Visitor activated a `mailto:` link; not a sent email |
   | `portfolio_view` | Portfolio view |
   | `service_view` | Service directory or service detail view |
   | `pricing_view` | Pricing view |
   | `solutions_view` | Solutions view |

4. Mark `generate_lead` as a GA4 **key event** only after verifying it fires once after a successful API response. Keep clicks and `form_start` as supporting events, not conversions. GA4 Enhanced Measurement may emit its own `form_start` / `form_submit`; inspect that setting and avoid duplicate counts by disabling the overlapping auto event or keeping the custom event distinct.
5. Consent is denied by default. GTM loads only after the visitor accepts optional analytics; ad storage/personalization remains denied. Configure event tags to require `analytics_storage` consent. Rejection must produce no GA4 analytics request; accepting should update consent before the container fires.
6. Use GTM Preview / Tag Assistant and GA4 DebugView to test consent-denied, consent-granted, successful form response, failed form response, and contact-link cases. Use a test/staging environment for submissions; do not create a synthetic production enquiry. Verify exactly one `generate_lead`, and confirm no form fields, email, phone, message, URL query contents, or other personal data are sent.
7. Publish the container with owner approval. Re-test on production without submitting an actual enquiry, and record the publish version/date, stream, consent behavior, event counts in DebugView, and final GA4 property timezone.

The site-side event helper is consent-gated and sends event names only (no event parameters). `pricing_view` and `solutions_view` were emitted by the site but previously excluded by the allowlist; the current un-deployed patch allows both and adds regression tests. This source behavior does **not** prove the GTM triggers exist or GA4 has received any event.

## Core Web Vitals baseline

**Field baseline:** Not available. The Search Console CWV property/report was not accessible, and a PageSpeed Insights API request was rate-limited (HTTP 429); no PSI score or CrUX field metric is claimed.

Once available, record the collection date, device, page/origin, data source, sample/coverage, and exact value/status. Use the same representative URL set on mobile and desktop:

- `/`
- `/services/website-design-development`
- `/services/seo-services`
- `/portfolio`
- `/project/trimurti-dham`

For PageSpeed Insights, keep **Lighthouse lab** results separate from **CrUX field** data. Field Core Web Vitals are assessed at the 75th percentile over a rolling 28-day window when sufficient Chrome UX data exists. Record LCP, INP and CLS field values and good/needs-improvement/poor status where supplied; report “no field data” rather than substituting lab values. Also capture Lighthouse performance score, LCP, CLS and TBT as diagnostic lab results, not as field CWV or a ranking.

Initial first-party measurement attempts on 19 December 2026 were blocked by PSI API HTTP 429; retry through the PageSpeed Insights web UI later and record its actual output. The live technical checks (HTTP, sitemap, metadata, canonical and initial H1) are not substitutes for CWV.

## Organic lead attribution and reporting

- At present, the backend stores successful enquiries in the Admin dashboard, but no source/UTM fields or analytics-to-enquiry reconciliation are implemented. Enquiries are not emailed. A GA4 `generate_lead` event is aggregate/consent-dependent and cannot identify which Admin enquiry came from organic search.
- Start with GA4's consented session/source reporting and GSC's aggregate query/page clicks. Do not send personal form data to GA4 or join analytics to named enquiries.
- If per-enquiry source attribution is later required, first approve a privacy notice, consent basis, retention and deletion rules, access controls, and migration/rollback plan. Only then design minimal first-party source fields; never add identifiers or personal fields to GA4 event payloads.
- Define “qualified lead” and its owner before reporting it. A click, form start, API success, WhatsApp launch or call-button activation is not by itself a qualified lead. Reconcile only aggregate counts until an approved privacy-safe process exists.
- Report organic clicks/impressions from GSC; organic sessions and the `generate_lead` key event from GA4; actual saved enquiries from the Admin system; and qualified leads only from the approved qualification process. State differences and consent gaps rather than forcing those counts to match.

## SEO, GEO and AEO baseline

The verified **technical SEO baseline after deployment (19 December 2026)** is: 41 unique sitemap URLs (8 core, 13 services, 10 demos and 10 projects); 41/41 return HTTP 200 with matching canonical URLs after URI normalization; 31 valid content dates, with project dates omitted; four private pages are crawlable and `noindex`; and all five previously affected routes have initial-HTML H1s. Production initial-HTML tests passed for 21 static routes and one project route.

This is not a search visibility baseline. There is no verified GSC data, ranking export, indexed-page report, field CWV data, GA4 receipt, qualified-lead source data, or AI citation sample available. Do not claim those measurements or an SEO/GEO/AEO improvement from technical deployment checks alone.

To establish a reproducible visibility baseline after access is granted:

1. Save a dated GSC export for India with query/page/device/date dimensions and a matching GA4 organic landing-page/key-event export. Record filters, date range, timezone, consent limitations and data gaps.
2. Use fixed, non-personalized India query checks for the existing national services (for example: website development company India; custom software development India; CRM development India; hospital management software India; real estate CRM India; SEO services India). Record engine, date/time, locale, query, result position/feature and Eaglebytes URL. These manual checks are snapshots, not a rank tracker.
3. For AEO/GEO, use a small fixed set of answer-seeking prompts about Eaglebytes' identity, Kolkata base, India service coverage and supported services. Record the exact prompt, product/mode, locale, date, whether Eaglebytes is cited, the cited URL and a saved evidence link/screenshot. Keep “not cited” and “not returned” as outcomes; do not generalize a small sample to overall AI visibility.
4. Repeat the same query/prompt set monthly, maintaining identical language, locale, device and product mode. Keep observed Google organic positions, Search Console average position, AI answer citations and featured snippets as separate metrics.

**Baseline visibility state:** unmeasured pending property access and first reproducible query/prompt collection. Google Trends interest or an isolated SERP is not Search Console volume, a stable rank, or proof of an AI citation trend.

## Access checklist and handoff

- [ ] GSC verified Domain property `eaglebytes.in` with named-user access.
- [ ] DNS administrator available if domain verification is not complete.
- [ ] GA4 property/stream and property timezone identified; named-user access granted.
- [ ] GTM `GTM-T7KT6JZ8` ownership verified; publish access and approval path identified.
- [ ] Privacy owner approves consent copy, event policy, retention and source attribution.
- [ ] Lead owner defines “qualified” and provides an aggregate reporting workflow.
- [ ] PSI/CWV measurement completed and dated; GSC CWV availability noted.
- [ ] First GSC/GA4 exports and fixed GEO/AEO query sample saved with provenance.

## References

- [Search Console setup and verification](https://support.google.com/webmasters/answer/34592)
- [Submit a sitemap in Search Console](https://support.google.com/webmasters/answer/7451001)
- [Search Console Performance report](https://support.google.com/webmasters/answer/7576553)
- [URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
- [GA4 consent mode](https://support.google.com/analytics/answer/9976101)
- [GA4 key events](https://support.google.com/analytics/answer/13128484)
- [Tag Manager consent settings](https://support.google.com/tagmanager/answer/10718549)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Core Web Vitals](https://web.dev/articles/vitals)
- [Google guidance for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
