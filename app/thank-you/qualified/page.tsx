import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Inquiry received", robots: { index: false, follow: false } };

export default function QualifiedThankYou() {
  return (
    <main className="thank-you-page">
      <p className="eyebrow">Next step</p>
      <h1>{siteConfig.leadIntakeEnabled ? "Your inquiry was received." : "This is the qualified-path preview."}</h1>
      <p>{siteConfig.leadIntakeEnabled ? "Use the scheduling link to choose a time for an initial conversation. Do not send medical or financial records through calendar notes." : "No information was submitted. Scheduling remains disabled until the production compliance and integration gates are complete."}</p>
      {siteConfig.leadIntakeEnabled && siteConfig.calendlyUrl ? <a className="button-link" href={siteConfig.calendlyUrl}>Choose a time</a> : <Link className="button-link" href="/">Return to the preview</Link>}
    </main>
  );
}
