# Lead generation plan

## Existing path

The homepage has a “Tell us about your project” form with name, email, optional phone/website, service choices, budget, timeline and a brief. Successful enquiries are stored in the Admin dashboard; they are not emailed. If database storage fails, the API returns an error and the form presents the email link rather than showing a false success. A hidden anti-spam field is checked before persistence. Existing email, phone and WhatsApp links remain available.

Allow-listed interaction events cover form start, successful submit/lead, portfolio/service/pricing/solutions views and contact-link clicks. They are blocked until optional analytics consent is granted and contain no form data. The site emits event labels, but GTM trigger configuration and GA4 receipt still require access and verification; source tests do not establish collection. See [SEO_MEASUREMENT_SETUP.md](./SEO_MEASUREMENT_SETUP.md) for setup and test steps.

## Improvements to consider

1. Keep a clear quote CTA on home, services, solutions, portfolio and project pages, carrying service/project context into the existing form where possible.
2. Explain the next step near each CTA: enquiry review, written scope/price/timing, then a call if the prospect wants to proceed.
3. Use service-specific form selections and concise prompts; avoid adding mandatory fields that increase friction.
4. Establish an operational routine to review Admin > Enquiries daily and assign an owner for follow-up. The current system does not send an email alert.
5. Track funnel health using aggregate, consent-respecting analytics only after a privacy review. GA4/GTM setup is not yet verified. Add source attribution only with explicit approval of data handling and any required schema changes.
6. Test the form on mobile and with keyboard/screen-reader navigation; preserve inline error/success feedback.

## Not implemented yet

No CRM pipeline/source fields, durable duplicate detection, email notification, lead scoring or attribution fields were added. These require approved data retention/consent decisions and reliable Neon capacity before any schema change. No external CRM/email vendor or paid service was added.

## Constraints

- No Neon schema or data changes are included or authorized in this task.
- Do not add an external CRM, paid service or email provider without approval.
- Do not claim response-time or conversion improvements until measured.
- Analytics tags remain governed by the existing consent controls; do not bypass consent to improve attribution.
