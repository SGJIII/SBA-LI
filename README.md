# Shoreline Brokerage Services

Next.js App Router site for Shoreline Brokerage Services LLC. The homepage presents large-case life insurance, liquidity and financing coordination, and charitable joint ventures. SBA education, the closing planner and the original Washington intake remain available. Production activation is state-specific; Washington is the first planned accepting state, while California and Oregon remain unavailable until their separate gates are complete.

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

The JV Foundation category and full guide are at `/jv-foundation` and `/jv-foundation/guide`. The canonical manuscript and source register live in `lib/jv-foundation-guide.json`; both the server-rendered web edition and PDF use this content. The category is an editorial label, not a legal entity or tax status. The publication contains public authorities and original educational analysis, not confidential opinions or client records.

After editing the manuscript, run `python3 scripts/build-jv-foundation-pdf.py` in an environment with ReportLab installed. Render and visually check every PDF page, then commit `public/downloads/jv-foundation-guide.pdf` with the manuscript. The PDF is a checked-in asset and does not add a Python dependency to Netlify builds. Update publication metadata and sitemap dates only after substantive review. Run `pnpm test`, `pnpm lint`, `pnpm typecheck` and the production build before release. Web search stays local to the browser and does not transmit reader queries; the full article remains readable and crawlable without JavaScript. Search-engine indexing itself is not guaranteed by deployment.

The MDX borrower resources were reviewed against SBA SOP 50 10 version 8 on August 26, 2026. Re-review them against version 8.1 before its October 1, 2026 effective date.

## Founder-positioning release

The primary introduction uses the existing approved Calendly and email configuration. General introductions establish fit; the site does not expand state insurance authority. The original SBA inquiry remains at `/#qualification`, with its existing state gates and Netlify submission endpoint unchanged.

`contact_click` measures calendar/email link intent using only a fixed contact-method value. It does not mean a meeting was booked and is not a successful lead. `generate_lead` remains reserved for a successful SBA form submission. GA4 key-event configuration and Calendly booking completion require separate verification; this release does not claim or manufacture conversions.
