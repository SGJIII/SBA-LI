# Shoreline SBA Life Insurance

Next.js App Router site for Shoreline Brokerage Services LLC. The initial deployment is a noindex review preview with lead intake and external notifications disabled.

## Local development

Use Node 22 and pnpm 11.19.0.

```bash
pnpm install
pnpm dev
```

The preview intentionally does not generate Netlify's static form detector. Copy `.env.example` to a local environment file only when needed; never commit real values.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

## Production activation

Setting `NEXT_PUBLIC_LEAD_INTAKE_ENABLED=true` activates a strict build guard. The build fails unless the public business details, CA/OR entity license numbers, state authority and appointment approvals, privacy/copy/referral approvals, Calendly URL, and Twilio/Resend runtime configuration are all present. Secrets belong in Netlify environment variables only.

The generated Netlify form detector is ignored by Git and created during an enabled production build. Verified submissions trigger `netlify/functions/submission-created.ts` using Netlify's typed `formSubmitted` event.

## Content review

The MDX borrower resources were reviewed against SBA SOP 50 10 version 8 on August 26, 2026. Re-review them against version 8.1 before its October 1, 2026 effective date.
