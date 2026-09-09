import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl, LEGAL_ENTITY, PRODUCER_NAME } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Shoreline Brokerage Services",
  description: "Meet Samuel G. Johnson, founder of Shoreline Brokerage Services, focused on life insurance and coordinated founder planning.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Shoreline Brokerage Services", description: "An insurance-led approach to founder liquidity, family protection and charitable planning.", url: "/about" },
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
      jobTitle: "Founder and Insurance Producer",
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
          <p className="eyebrow">Insurance-led. Implementation-focused.</p>
          <h1>Complex planning needs connected thinking.</h1>
          <p className="content-description">Shoreline brings an insurance perspective to founder wealth, family liquidity and philanthropic planning, working alongside the advisers already at the table.</p>
        </div>
      </div>
      <main className="about-shell">
        <section className="about-intro" aria-labelledby="about-shoreline">
          <div><p className="eyebrow">The brokerage</p><h2 id="about-shoreline">Shoreline Brokerage Services LLC</h2></div>
          <div>
            <p>Shoreline Brokerage Services LLC is a Washington-domiciled insurance brokerage with active Washington insurance producer entity license <strong>1373256</strong>.</p>
            <p>Our focus includes large-case life insurance, liquidity and premium-financing considerations, and charitable joint ventures. We help connect the insurance work with the legal, tax, investment and financing decisions around it.</p>
          </div>
        </section>
        <section className="credential-panel" id="samuel-g-johnson" aria-labelledby="about-samuel">
          <div><p className="eyebrow">Founder &amp; licensed producer</p><h2 id="about-samuel">Samuel G. Johnson</h2></div>
          <div>
            <p>Samuel founded Shoreline after working across advisory operations, technology, product and growth. His experience includes helping establish and operate an advisory business and helping develop a charitable joint-venture approach involving individual and nonprofit ownership, investment management and independent oversight.</p>
            <p>That work shaped a practical approach: understand the objective, identify the constraints, bring the right specialists together and follow through. Alongside insurance, Samuel invests in and helps build service businesses, applying technology and growth systems to established operations.</p>
            <p>Samuel G. Johnson holds active Washington individual insurance producer license <strong>1363896</strong> and is the designated responsible licensed person for Shoreline.</p>
            <p>Licensing can be checked through the <a href="https://www.insurance.wa.gov/agent-and-company-lookup-tool" target="_blank" rel="noreferrer">Washington Office of the Insurance Commissioner lookup tool</a>.</p>
          </div>
        </section>
        <section className="role-grid" aria-label="Roles in the process">
          <article><span>01</span><h2>Your priorities</h2><p>Family protection, business continuity, liquidity and philanthropy set the direction. The insurance recommendation should follow those objectives.</p></article>
          <article><span>02</span><h2>Your specialists</h2><p>Legal, tax, investment and financing advisers retain their respective responsibilities. Insurers and lenders make their own underwriting and approval decisions.</p></article>
          <article><span>03</span><h2>Shoreline</h2><p>Brings the insurance perspective, helps organize information and coordinates the case across advisers, underwriting and implementation.</p></article>
        </section>
        <section className="review-standard">
          <p className="eyebrow">Editorial standard</p>
          <h2>A clear distinction between education and advice.</h2>
          <p>Our planning discussions are educational and do not provide legal, tax or investment advice. Insurance services depend on applicable licensing and carrier authority. Direct insurance inquiries through this site currently remain limited to Washington.</p>
          <p>Borrower articles identify the official sources used, the governing SBA SOP version, and the date reviewed. Content is educational and cannot replace the lender&apos;s written condition, the carrier&apos;s underwriting decision, or transaction-specific legal and tax advice.</p>
          <p>Articles currently reference SBA SOP 50 10 version 8. Version 8.1 is scheduled for a source-by-source content review before it becomes effective October 1, 2026.</p>
          <div className="inline-links"><Link className="button-link" href="/#contact">Start a conversation</Link><Link href="/disclosures">Read licensing disclosures</Link></div>
        </section>
      </main>
    </>
  );
}
