import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLink } from "@/components/ReadingLink";
import { LEGAL_ENTITY, PRODUCER_NAME } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Shoreline Brokerage Services",
  description: "How Shoreline works with families, business owners and their advisers on life insurance decisions.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Shoreline Brokerage Services", description: "Life insurance for families, collectors and business owners.", url: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <div className="content-hero">
        <div className="content-hero-inner">
          <p className="eyebrow">About the brokerage</p>
          <h1>Shoreline Brokerage Services</h1>
          <p className="content-description">We help families and business owners decide how much life insurance they need and how to pay for it.</p>
        </div>
      </div>
      <section className="wrap split about" id="samuel-g-johnson">
        <div>
          <p className="eyebrow">Founder</p>
          <h2>{PRODUCER_NAME}</h2>
          <ReadingLink href="/#contact">Arrange a conversation</ReadingLink>
        </div>
        <div className="prose">
          <p>Samuel founded {LEGAL_ENTITY} and is your first point of contact. A useful starting question is what your family would need to pay for in the first year after a death.</p>
          <p>For a collector, that might mean giving heirs time to keep or sell a painting. For a business owner, it might mean giving a partner the cash to buy the family’s shares.</p>
          <p>Samuel reviews what existing policies would pay, compares new coverage where appropriate and works with the family’s advisers on questions of cost and timing. If borrowing comes up, he can help compare <Link href="/premium-financing">premium financing</Link> with paying premiums directly.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Who decides what?</h2>
          <div className="prose">
            <p>Shoreline handles the insurance review. The insurer decides whether to issue a policy. A lender makes its own credit decisions. Your attorney and tax adviser handle ownership, trust and tax questions.</p>
            <p>Services depend on licensing and carrier authorization. Washington license references are 1373256 for the brokerage and 1363896 for the producer. Check current status through the <a href="https://www.insurance.wa.gov/agent-and-company-lookup-tool">Washington Office of the Insurance Commissioner</a>.</p>
            <Link href="/disclosures">Licensing and disclosures</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
