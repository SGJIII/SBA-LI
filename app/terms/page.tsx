import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Terms of use", description: "Terms governing the Shoreline Brokerage Services website.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <main className="legal-page">
      <p className="eyebrow">Website terms</p>
      <h1>Terms of use</h1>
      <p>This website provides general educational information. It is not an insurance application, offer, binder, policy, approval, commitment, legal opinion, tax advice, or lender decision.</p>
      <h2>No guarantee</h2>
      <p>Insurance eligibility, coverage amount, price, underwriting path, examination requirements, timing, and collateral-assignment processing are controlled by the applicable insurer and lender. No result or closing date is guaranteed.</p>
      <h2>No SBA or lender affiliation</h2>
      <p>Shoreline Brokerage Services LLC is not affiliated with or endorsed by the U.S. Small Business Administration or any lender.</p>
      <h2>Inquiry limitations</h2>
      <p>{siteConfig.leadIntakeEnabled ? `Initial inquiries are accepted only from residents of ${siteConfig.acceptingStates.join(", ")}. This website does not accept an insurance application.` : siteConfig.indexable ? "The website is public, but its online inquiry form is temporarily paused." : "Applications and inquiries are not being accepted through this preview."} Do not enter or transmit medical, financial, tax, identity, or policy information.</p>
      <h2>Professional advice</h2>
      <p>Consult your lender and appropriately qualified legal, tax, and insurance professionals about your transaction and collateral assignment.</p>
      <p><Link href="/">Return home</Link></p>
    </main>
  );
}
