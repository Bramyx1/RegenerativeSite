# Regenerative Center Website Migration Audit

## Scope

This audit is based on the publicly accessible pages and search-indexed snippets for:

- [Homepage](https://regencenterexperts.com/)
- [Free Case Review](https://regencenterexperts.com/free-case-review/)
- [Contact](https://regencenterexperts.com/contact/)
- [Terms, Privacy, and Disclaimer](https://regencenterexperts.com/terms-privacy-disclaimer/)
- [Baptist Health Paducah](https://www.baptisthealth.com/locations/baptist-health-paducah)
- [Mercy Health Lourdes Hospital](https://www.mercy.com/locations/hospitals/paducah/lourdes-hospital)

## Executive Summary

The current site appears to be a content-heavy clinic website with blog content, service landing pages, patient testimonials, contact forms, a complimentary case review flow, and a "BOOK ONLINE" call to action. Publicly visible HTML and indexed content do not expose Google Tag Manager, Google Analytics IDs, Meta Pixel, CallRail, HubSpot, Tebra, or Stripe references.

That does **not** prove they are absent. It only means they were not surfaced in the crawlable output available from public inspection.

## What Must Be Preserved

- Core conversion paths:
  - `BOOK ONLINE`
  - `Schedule a Complimentary Case Review`
  - `Make an Appointment`
  - contact form submission
  - phone calls to `(270) 554-5114`
- Local business trust signals:
  - address, hours, insurance note, testimonials, provider credibility
- SEO assets:
  - service pages
  - blog/article URLs
  - testimonials
  - terms/privacy/disclaimer page
- Social links:
  - Facebook
  - Instagram
  - TikTok
  - YouTube

## Current-Site Findings

### 1. Public CTAs and patient actions

- The homepage exposes both `BOOK ONLINE` and `Schedule a Complimentary Case Review`.
- The homepage and service pages repeatedly push users to a complimentary case review and appointment flow.
- The contact page includes a "Book an Appointment" section and a contact form.
- The free-case-review page explicitly says users can call or complete a form and that a coordinator confirms the time.

Implication:
The new site needs at least two distinct flows:

- scheduling / case review
- contact / lead capture

### 2. Existing form usage

Search snippets show:

- `The Regenerative Center -- Get Started Contact Form (Homepage)`
- `The Regenerative Center -- Contact Us Form`

Inference:
There is almost certainly a CMS-managed form system or embedded form on the current site, even though the public HTML snapshot did not reveal the provider name. This should be treated as an active conversion dependency.

### 3. Blog and organic search footprint

The site has indexed articles and service pages, including examples like:

- neuropathy story content
- PRP hair restoration story content
- sciatica / scoliosis / degenerative disc content
- stem cell and PRP knee pain relief content

Implication:
If this is replaced with a net-new site, URL mapping and 301 redirects are mandatory.

### 4. Visible platform signals

Publicly visible signals suggest a CMS-backed site with blog/comments functionality:

- multiple content pages and posts
- comments UI text such as `Loading Comments...` and `Write a Comment...`

Inference:
The current site is likely WordPress or another CMS with similar blog/comment patterns. This should be verified from admin access before migration planning is finalized.

### 5. Analytics / tag-manager findings

I searched the available public output for:

- `googletagmanager`
- `gtag`
- `google-analytics`
- `GTM-`
- `UA-`
- `G-`
- `meta pixel`
- `callrail`
- `hubspot`

Result:
No matches surfaced in the publicly retrievable page output I inspected.

Important limitation:
This is not a full source-code or runtime-network audit. Some tags may only appear:

- after consent
- through a tag manager loaded asynchronously
- via browser-executed scripts not shown in the accessible page output
- only to certain regions, devices, or campaigns

## High-Priority Verification Checklist

Before building the production replacement, confirm these in the current website admin, DNS, and browser runtime:

1. Google Tag Manager
2. Google Analytics 4 property IDs
3. Google Ads conversion tags
4. Search Console ownership and sitemap setup
5. Meta Pixel
6. Call tracking provider, if any
7. Existing form provider and destination inbox/CRM
8. Booking platform behind `BOOK ONLINE`
9. Any patient portal links
10. Any payment platform already in use
11. Cookie consent tooling
12. ReCAPTCHA or anti-spam services
13. SEO plugin settings and metadata export
14. Redirect rules currently in place
15. Domain verification records for Google, Meta, Microsoft, etc.

## Tebra / Stripe Requirements for the New Site

### Tebra

Use Tebra for:

- online appointment scheduling
- provider or visit-type selection
- case review requests if supported by their workflow

Needed before implementation:

- whether Tebra provides embedded scheduling, hosted scheduling links, or API credentials for this account
- what appointment types should be exposed publicly
- whether new-patient vs established-patient flows need to differ
- whether event hooks/webhooks exist for booking started / completed

### Stripe

Use Stripe for:

- deposits
- membership or wellness plan payments
- invoice checkout
- simple pay-now billing links

Needed before implementation:

- exact payment use cases
- whether payments are one-time, recurring, or invoice-based
- whether patient identity must be matched to an internal system before payment
- what post-payment confirmation and tracking events are required

## Recommended Event Tracking for the New Site

- `appointment_cta_clicked`
- `appointment_scheduler_opened`
- `appointment_request_submitted`
- `appointment_booked`
- `payment_cta_clicked`
- `payment_checkout_started`
- `payment_completed`
- `phone_click`
- `email_click`
- `form_submitted`

## Design Direction Taken From Baptist and Mercy

Useful patterns from the reference sites:

- quick-access utilities for scheduling, calls, directions, and departments
- stronger location and contact prominence
- clearer service taxonomy
- more structured trust-building
- less decorative clutter around critical actions

Recommended adaptation for Regen Center:

- premium private-clinic aesthetic rather than big-hospital bureaucracy
- persistent schedule and pay actions
- care areas grouped around patient goals
- visible local trust signals near the top of the page

## Sources

- [The Regenerative Center homepage](https://regencenterexperts.com/)
- [The Regenerative Center free case review page](https://regencenterexperts.com/free-case-review/)
- [The Regenerative Center contact page](https://regencenterexperts.com/contact/)
- [The Regenerative Center terms/privacy/disclaimer](https://regencenterexperts.com/terms-privacy-disclaimer/)
- [Baptist Health Paducah](https://www.baptisthealth.com/locations/baptist-health-paducah)
- [Mercy Health Lourdes Hospital](https://www.mercy.com/locations/hospitals/paducah/lourdes-hospital)
