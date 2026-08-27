import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl, LEGAL_ENTITY, PRODUCER_NAME } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Shoreline Brokerage Services",
  description: "Meet Shoreline Brokerage Services LLC and Washington-licensed insurance producer Samuel G. Johnson.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Shoreline Brokerage Services", description: "Washington-licensed guidance for SBA borrowers navigating lender-requested life insurance.", url: "/about" },
};

export default function AboutPage() {
  const origin = getSiteUrl();
  const organizationId = new URL("/#organization", origin).toString();
  const personId = new URL("/about#samuel-g-johnson", origin).toString();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Shoreline Brokerage Services",
      url: new URL("/about", origin).toString(),
      mainEntity: { "@id": organizationId },
    },
    {
      "@context": "https://schema.org",
      "@type": "InsuranceAgency",
      "@id": organizationId,
      name: LEGAL_ENTITY,
      url: origin.toString(),
      areaServed: { "@type": "State", name: "Washington" },
      employee: { "@id": personId },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: PRODUCER_NAME,
      jobTitle: "Insurance Producer",
      worksFor: { "@id": organizationId },
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <div className="content-hero">
        <SiteHeader compact />
        <div className="content-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>About</span></nav>
          <p className="eyebrow">Washington-licensed guidance</p>
          <h1>Built around a specific closing problem.</h1>
          <p className="content-description">Shoreline helps Washington business borrowers organize lender-requested life insurance and collateral-assignment steps without promising a carrier decision or closing date.</p>
        </div>
      </div>
      <main className="about-shell">
        <section className="about-intro" aria-labelledby="about-shoreline">
          <div><p className="eyebrow">The brokerage</p><h2 id="about-shoreline">Shoreline Brokerage Services LLC</h2></div>
          <div>
            <p>Shoreline Brokerage Services LLC is a Washington-domiciled insurance brokerage with active Washington insurance producer entity license <strong>1373256</strong>.</p>
            <p>The site focuses on a narrow borrower need: understanding and coordinating life insurance requested in connection with an SBA or other business loan.</p>
          </div>
        </section>
        <section className="credential-panel" id="samuel-g-johnson" aria-labelledby="about-samuel">
          <div><p className="eyebrow">Licensed producer</p><h2 id="about-samuel">Samuel G. Johnson</h2></div>
          <div>
            <p>Samuel G. Johnson holds active Washington individual insurance producer license <strong>1363896</strong> and is the designated responsible licensed person for Shoreline.</p>
            <p>Licensing can be checked through the <a href="https://www.insurance.wa.gov/agent-and-company-lookup-tool" target="_blank" rel="noreferrer">Washington Office of the Insurance Commissioner lookup tool</a>.</p>
          </div>
        </section>
        <section className="role-grid" aria-label="Roles in the process">
          <article><span>01</span><h2>The lender</h2><p>Defines the insurance condition and decides whether the policy and assignment evidence satisfy the loan closing requirement.</p></article>
          <article><span>02</span><h2>The carrier</h2><p>Controls underwriting, product availability, policy issuance, and whether and how its assignment form is recorded.</p></article>
          <article><span>03</span><h2>Shoreline</h2><p>Helps the borrower clarify requirements, review available paths, and coordinate follow-through among the parties.</p></article>
        </section>
        <section className="review-standard">
          <p className="eyebrow">Editorial standard</p>
          <h2>Source-backed, dated, and intentionally narrow.</h2>
          <p>Borrower articles identify the official sources used, the governing SBA SOP version, and the date reviewed. Content is educational and cannot replace the lender&apos;s written condition, the carrier&apos;s underwriting decision, or transaction-specific legal and tax advice.</p>
          <p>Articles currently reference SBA SOP 50 10 version 8. Version 8.1 is scheduled for a source-by-source content review before it becomes effective October 1, 2026.</p>
          <div className="inline-links"><Link className="button-link" href="/resources">Browse borrower resources</Link><Link href="/disclosures">Read licensing disclosures</Link></div>
        </section>
      </main>
    </>
  );
}
