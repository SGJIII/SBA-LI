# Shoreline Brokerage Services

Next.js App Router site for Shoreline Brokerage Services LLC. The homepage features life insurance for collectors and links to the conditional, educational comparison at /premium-financing. The illustration plates are first-party SVG paths. Rebuild them offline with `node scripts/engraving.mjs`. No client or institutional names belong in the hypothetical example. SBA education, the closing planner and the original Washington intake remain available. Production activation is state-specific; Washington is the first planned accepting state, while California and Oregon remain unavailable until their separate gates are complete.

## Local development

Use Node 22 and pnpm 11.19.0.

```bash
pnpm install
pnpm dev
```

An intake-disabled build intentionally does not generate Netlify's static form detector. Copy `.env.example` to a local environment file only when needed; never commit real values.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

## Production activation

Setting `NEXT_PUBLIC_LEAD_INTAKE_ENABLED=true` activates a strict build guard. `NEXT_PUBLIC_ACCEPTING_STATES` and `ACCEPTING_STATES` must contain the same comma-separated state list. The build requires public business details, verified entity authority for every accepting state, privacy/copy approval, and a Calendly URL. Washington may accept a preliminary inquiry before a carrier is selected; carrier authority is confirmed before any application or carrier-specific transaction. The initial launch uses Netlify Forms as the durable inbox; Twilio operator alerts and Resend acknowledgments are optional. CA and OR entity license numbers and appointment approval are required only when those states are activated. Secrets belong in Netlify environment variables only.

For a Washington-only launch, both accepting-state variables must be `WA`. Keep both referral flags false; no contact fields are then shown and no contact data is retained for residents of other states. Referral intake has its own public/server flags and cannot activate without `REFERRAL_PROGRAM_APPROVED=true`.

The generated Netlify form detector is ignored by Git and created during an enabled production build. Verified submissions trigger `netlify/functions/submission-created.ts` using Netlify's typed `formSubmitted` event. Optional Twilio and Resend notifications run only when their complete credential sets are configured; notification availability never controls whether Netlify retains the form record.

## Content review

The site uses plain insurance-service descriptions. Retired planning pages and their downloadable guide are no longer part of the deployed source; historical versions remain in Git. Do not restore retired material without an explicit content review.

The MDX borrower resources were reviewed against SBA SOP 50 10 version 8 on August 26, 2026. Re-review them against version 8.1 before its October 1, 2026 effective date.

## Insurance services

The primary introduction uses the existing approved Calendly and email configuration. General introductions establish fit; the site does not expand state insurance authority. The original SBA inquiry remains at `/#qualification`, with its existing state gates and Netlify submission endpoint unchanged.

`contact_click` measures calendar/email link intent using only a fixed contact-method value. It does not mean a meeting was booked and is not a successful lead. `generate_lead` remains reserved for a successful SBA form submission. GA4 key-event configuration and Calendly booking completion require separate verification; this release does not claim or manufacture conversions.
