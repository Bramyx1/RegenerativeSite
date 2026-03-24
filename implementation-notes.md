# Implementation Notes

## Current state

The homepage is now integration-ready, not just conceptual:

- all schedule CTAs use `data-action="schedule"`
- all payment CTAs use `data-action="payment"`
- the site reads integration settings from [site-config.js](/Users/bailey/Documents/Regenerative%20Website/site-config.js)
- a modal can launch either a hosted link or embedded iframe flow
- contact form submissions emit tracking events
- a lightweight analytics helper pushes events into `window.dataLayer`

## Tebra setup

Tebra publicly says its online scheduling supports adding a unique URL to your website and that appointment requests can be confirmed or denied by the practice. Source: [Tebra online scheduling](https://www.tebra.com/patient-experience/online-scheduling/).

Use one of these modes in [site-config.js](/Users/bailey/Documents/Regenerative%20Website/site-config.js):

- `hosted-link`
  - set `integrations.tebra.url` to the public scheduling URL
- `iframe`
  - set `integrations.tebra.iframeUrl` if the Tebra experience is allowed to be embedded

If Tebra only supports a hosted patient booking URL, keep `mode: "hosted-link"`.

## Stripe setup

Stripe officially supports both hosted Checkout and embedded Checkout/Elements flows. Sources:

- [Checkout quickstart](https://docs.stripe.com/checkout/quickstart)
- [How Checkout works](https://docs.stripe.com/payments/checkout/how-checkout-works)

Use one of these modes in [site-config.js](/Users/bailey/Documents/Regenerative%20Website/site-config.js):

- `hosted-link`
  - point to a Stripe Payment Link or a server-created Checkout Session URL
- `iframe`
  - only if you are using an embeddable Stripe flow served from your own secure application

Important:
Do not place Stripe secret keys in frontend code. The frontend should only receive:

- a publishable key, if using Stripe.js
- a Payment Link URL
- or a server-generated Checkout Session URL

## Suggested production architecture

Frontend:

- marketing site
- schedule CTA opens Tebra flow
- pay CTA opens Stripe flow
- analytics events emitted on clicks, modal opens, and form submission

Backend:

- endpoint to create Stripe Checkout Sessions if you need dynamic billing
- webhook endpoint for Stripe `checkout.session.completed`
- optional endpoint to proxy or record appointment request state if Tebra provides webhooks or callbacks

## Events already wired

- `appointment_cta_clicked`
- `appointment_scheduler_opened`
- `payment_cta_clicked`
- `payment_checkout_opened`
- `phone_click`
- `email_click`
- `form_submitted`

## Next production tasks

1. Replace the placeholder Tebra URL.
2. Replace the placeholder Stripe URL or connect a real backend.
3. Add the actual GTM container ID to the production site.
4. Connect form submissions to the destination inbox or CRM.
5. Add success/cancel URLs for scheduling and payments.
