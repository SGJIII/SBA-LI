import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Privacy notice", description: "Privacy notice for the Shoreline Brokerage Services SBA life insurance website.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <p className="eyebrow">Last reviewed August 27, 2026</p>
      <h1>Privacy notice</h1>
      <p>{siteConfig.leadIntakeEnabled ? `Shoreline accepts initial inquiries only from residents of ${siteConfig.acceptingStates.join(", ")}. It does not request or accept an insurance application through this website.` : siteConfig.indexable ? "This website is live, but the online inquiry form is temporarily paused. No contact information is collected through the availability flow while intake is disabled." : "This deployment is a review preview. Lead intake and third-party notifications are disabled, and you should not enter personal information into the preview form."}</p>
      <h2>Information the inquiry form collects</h2>
      <p>When intake is available, the form requests only a loan-amount range, expected closing date, state of residence, name, optional business name, email, phone number, and consent records. It is not designed to collect medical, financial, tax, identity, or policy documents.</p>
      <h2>How information is used</h2>
      <p>Information submitted from an accepting state is used to respond to the request and coordinate an initial conversation. When referral intake is disabled, no contact information is requested or retained from other states.</p>
      <h2>Service providers</h2>
      <p>Netlify Forms stores the inquiry and may notify Shoreline of a verified submission. Calendly is offered separately for scheduling. Shoreline may later enable a transactional email or operator-notification provider. Each enabled provider processes information under its own terms and privacy practices.</p>
      <h2>Website analytics</h2>
      <p>This site uses Google Analytics to understand page visits, site navigation, device and browser categories, approximate geography, and successful inquiry submissions. Shoreline sends a form name and direct-or-referral route with a successful-submission event; it does not send the form&apos;s name, business name, email, phone number, loan range, closing date, or other entered fields to Google Analytics. Google processes analytics data under its <a href="https://policies.google.com/privacy">privacy policy</a>, and Google provides a <a href="https://tools.google.com/dlpage/gaoptout">browser opt-out add-on</a>.</p>
      <h2>Retention and requests</h2>
      <p>Unconverted website inquiries are reviewed at least annually and deleted when they are no longer reasonably needed to respond, maintain the business record, meet a legal or regulatory obligation, resolve a dispute, or protect the service. To request access, correction, or deletion, contact {siteConfig.publicEmail ? <a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a> : "the public email shown after activation"} or {siteConfig.publicPhone ? <a href={`tel:${siteConfig.publicPhone}`}>{siteConfig.publicPhone}</a> : "the public phone shown after activation"}.</p>
      <p><Link href="/">Return home</Link></p>
    </main>
  );
}
