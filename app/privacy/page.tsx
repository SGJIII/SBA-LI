import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy notice", description: "Privacy notice for the Shoreline Brokerage Services SBA life insurance review site.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <p className="eyebrow">Last reviewed August 26, 2026</p>
      <h1>Privacy notice</h1>
      <p>This deployment is a review preview. Lead intake and third-party notifications are disabled, and you should not enter personal information into the preview form.</p>
      <h2>Information the production form is designed to collect</h2>
      <p>If intake is later activated, the form will request only a loan-amount range, expected closing date, state of residence, name, optional business name, email, phone number, and consent records. It is not designed to collect medical, financial, tax, identity, or policy documents.</p>
      <h2>How information would be used</h2>
      <p>For CA, WA, and OR inquiries, information would be used to respond to the request and coordinate an initial conversation. For other states, contact information would be collected only after separate referral consent and would not be shared until an approved, licensed referral program exists.</p>
      <h2>Service providers</h2>
      <p>When enabled, Netlify Forms would store the inquiry, Twilio would send a minimal alert to the operator for direct-state inquiries, and Resend would send a transactional acknowledgment. Calendly would be offered separately for scheduling. Each provider processes information under its own terms and privacy practices.</p>
      <h2>Retention and requests</h2>
      <p>Public intake will not be enabled until Shoreline approves a documented retention and deletion schedule. A public email and phone number for access, correction, or deletion requests will be published before activation.</p>
      <p><Link href="/">Return home</Link></p>
    </main>
  );
}
