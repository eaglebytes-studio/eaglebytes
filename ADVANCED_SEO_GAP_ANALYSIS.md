# Advanced SEO gap analysis

## Scope

This document is a preparation-only plan for a separate `feat/advanced-seo` branch. It does not authorize merge or production deployment.

## Current strengths

- Canonical HTTPS, robots.txt, sitemap, metadata, JSON-LD, service pages, project pages, and server-rendered project H1s are implemented.
- Public project and service content is available to traditional crawlers and search engines.
- The existing IndexNow integration is present but runtime acceptance is not verified.
- Consent-gated analytics and enquiry CTAs exist without a verified production conversion stream.

## Gaps and implementation sequence

1. **LLM SEO / GEO / AEO**
   - Add concise, source-backed answers to service pages and FAQs.
   - Define entity relationships consistently across Organization, WebSite, Service, BreadcrumbList, CreativeWork, and ContactPoint data.
   - Add optional `llms.txt` only after confirming the desired crawler policy and keeping it subordinate to robots.txt and sitemap.xml.
   - Do not claim AI citations or ranking impact without observable evidence.

2. **AI crawler accessibility**
   - Audit robots.txt and server response behavior for named AI crawlers.
   - Preserve public content access while keeping admin, account, API, login, and registration routes protected.
   - Verify crawler access using platform logs or controlled public requests; do not infer access from a static rule.

3. **Semantic and entity SEO**
   - Standardize service, location, organization, and portfolio entities.
   - Add evidence-backed service and case-study content with clear authorship, dates, scope, and outcomes.
   - Avoid invented reviews, credentials, addresses, or performance claims.

4. **Commercial and local SEO**
   - Map commercial intent to dedicated service pages and internal links.
   - Add Kolkata and India relevance only where supported by real service coverage.
   - Prepare a local-business entity strategy without changing DNS or creating unverified listings.

5. **Portfolio case studies**
   - Convert published projects into verified case studies with problem, approach, deliverables, and measured results where evidence exists.
   - Preserve current demo links and public media behavior.
   - Do not fabricate outcomes or analytics.

6. **Organic lead generation**
   - Improve service-to-enquiry paths and CTA relevance.
   - Keep anti-spam and database-failure behavior intact.
   - Verify durable lead persistence before relying on the funnel.

7. **GA4 conversion tracking**
   - Define consent-safe events for qualified CTA, form start, form success, and telephone/WhatsApp actions.
   - Validate event names and parameters in a test or staging environment.
   - Confirm production receipt only after obtaining owner-approved analytics access.

8. **IndexNow and indexing**
   - Verify the production key file, runtime key configuration, submission response, and retry behavior.
   - Verify Google and Bing indexing through their respective webmaster platforms.
   - Record indexed URLs and any crawl errors without changing DNS or hosting.

## Mandatory gates

- No merge or production deployment until a separate release review is approved.
- No paid tools, hosting upgrades, DNS changes, or configuration changes without separate authorization.
- No real production enquiry or fabricated analytics event during validation.
- Every claim in published content must be supported by project evidence or clearly labeled as a proposal.
- Run SEO tests, build, syntax checks, diff checks, and production verification on the final branch before any future merge.
