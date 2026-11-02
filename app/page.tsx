import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QualificationForm } from "@/components/QualificationForm";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactLink } from "@/components/ContactLink";
import { getSiteUrl, LEGAL_ENTITY, siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <main className="founder-home">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "InsuranceAgency",
        name: LEGAL_ENTITY, url: getSiteUrl().toString(),
        description: "Life insurance brokerage services for individuals, families and business owners.",
      }} />
      <section className="hero-shell founder-hero">
        <SiteHeader />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Shoreline Brokerage Services</p>
            <h1>Life insurance.<br /><em>Made clear.</em></h1>
            <p className="hero-lede">A straightforward conversation about your coverage needs, your budget and your next steps.</p>
            <div className="founder-actions">
              <Link className="button-link" href="#contact">Contact us</Link>
              <Link className="founder-secondary" href="#expertise">Our services</Link>
            </div>
          </div>
          <aside className="founder-note" aria-labelledby="insurance-note-title">
            <p className="eyebrow">Individuals, families &amp; business owners</p>
            <h2 id="insurance-note-title">Start with your needs.</h2>
            <p>We help you understand life insurance options and the steps involved in applying for coverage.</p>
            <ul>
              <li><span>01</span> Personal life insurance</li>
              <li><span>02</span> Business life insurance</li>
              <li><span>03</span> Existing coverage review</li>
            </ul>
            <Link className="founder-secondary" href="/about">About Shoreline</Link>
          </aside>
        </div>
      </section>
      <section className="process-section" id="expertise" aria-labelledby="expertise-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Our services</p><h2 id="expertise-heading">Insurance for everyday priorities.</h2></div>
          <p>Coverage decisions begin with the people and responsibilities that matter to you.</p>
        </div>
        <div className="process-grid">
          <article><span>01 / Personal</span><h3>Personal life insurance</h3><p>Discuss protection for your family, outstanding obligations and other life insurance needs. Review available options, premiums and policy terms.</p></article>
          <article><span>02 / Business</span><h3>Business life insurance</h3><p>Discuss life insurance needs related to business ownership or a lender's coverage requirement. Your insurer and lender determine their respective requirements and approvals.</p></article>
          <article><span>03 / Review</span><h3>Existing coverage review</h3><p>Review your current policy information and identify questions about coverage, premiums and beneficiaries. Changes depend on the terms of your policy and insurer requirements.</p></article>
        </div>
      </section>
      <section className="clarity-section" id="approach" aria-labelledby="approach-heading">
        <div className="clarity-card">
          <p className="eyebrow">What to expect</p><h2 id="approach-heading">Clear information.<br />Practical next steps.</h2>
          <p>We explain the insurance application process and help you organize the information the insurer requests.</p>
          <Link className="text-link" href="/about">About the brokerage</Link>
        </div>
        <div className="principles-list">
          <article><p>01</p><h3>Discuss your needs</h3><span>Start with your coverage goals, budget and existing policies.</span></article>
          <article><p>02</p><h3>Review the options</h3><span>Consider policy terms, costs and the insurer's requirements.</span></article>
          <article><p>03</p><h3>Apply for coverage</h3><span>Prepare the application and respond to underwriting requests. The insurer makes the coverage decision.</span></article>
        </div>
      </section>
      <section className="founder-contact process-section" id="contact" aria-labelledby="contact-heading">
        <div><p className="eyebrow">Get in touch</p><h2 id="contact-heading">Have a life insurance question?</h2><p>Contact Samuel Johnson to discuss your needs and confirm whether services are available in your state.</p></div>
        <div className="founder-contact-options">
          {siteConfig.calendlyUrl && <ContactLink className="button-link" href={siteConfig.calendlyUrl} destination="calendar" enabled={siteConfig.indexable}>Schedule a conversation</ContactLink>}
          {siteConfig.publicEmail && <ContactLink className="text-link" href={`mailto:${siteConfig.publicEmail}`} destination="email" enabled={siteConfig.indexable}>Email Samuel</ContactLink>}
          {!siteConfig.calendlyUrl && !siteConfig.publicEmail && <p>Contact details will appear when this site is published.</p>}
          <p className="contact-scope">Insurance services are subject to applicable licensing and carrier authorization. This site's direct inquiry form is limited to Washington.</p>
          <p className="contact-scope">Please do not send medical information, account details or confidential documents by email or through scheduling tools.</p>
        </div>
      </section>
      <section className="founder-sba process-section" aria-labelledby="sba-heading">
        <div className="founder-sba-intro">
          <p className="eyebrow">Business borrowers</p><h2 id="sba-heading">Life insurance for a business loan</h2>
          <p>If your lender requests life insurance, start with its written requirements. Our resources explain common application and collateral-assignment steps.</p>
          <div className="inline-links"><Link className="button-link" href="/sba-life-insurance-closing-planner">Build a closing checklist</Link><Link className="text-link" href="/resources">Read borrower guides</Link></div>
          <p className="contact-scope">Coverage, timing and assignment acceptance depend on the insurer and lender. Approval is not guaranteed.</p>
        </div>
        <QualificationForm leadIntakeEnabled={siteConfig.leadIntakeEnabled} siteIsLive={siteConfig.indexable} configuredStates={siteConfig.configuredStates} referralIntakeEnabled={siteConfig.referralIntakeEnabled} />
      </section>
      <section className="founder-scope"><p>Shoreline Brokerage Services LLC provides insurance brokerage services. We do not provide legal, tax or investment advice. Consult your own advisers on those matters.</p><Link href="/disclosures">Licensing &amp; disclosures</Link></section>
    </main>
  );
}
