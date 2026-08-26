import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QualificationForm } from "@/components/QualificationForm";
import { SiteHeader } from "@/components/SiteHeader";
import { getComplianceProfiles, getSiteUrl, LEGAL_ENTITY, siteConfig } from "@/lib/site-config";

export default function Home() {
  const profiles = getComplianceProfiles();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: LEGAL_ENTITY,
    url: getSiteUrl().toString(),
    description: "Washington insurance brokerage guidance for business borrowers navigating lender-requested SBA loan life insurance.",
    areaServed: { "@type": "State", name: "Washington" },
    ...(siteConfig.publicEmail ? { email: siteConfig.publicEmail } : {}),
    ...(siteConfig.publicPhone ? { telephone: siteConfig.publicPhone } : {}),
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shoreline Brokerage Services",
    alternateName: "Shoreline",
    url: getSiteUrl().toString(),
  };

  return (
    <main>
      <JsonLd data={[organizationSchema, websiteSchema]} />
      <section className="hero-shell">
        <SiteHeader />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Washington SBA loan life insurance</p>
            <h1>Life insurance for Washington SBA loan closings.</h1>
            <p className="hero-lede">
              Understand lender-requested coverage, possible accelerated underwriting,
              and collateral assignment with a Washington-licensed insurance producer.
              Availability and timing remain subject to carrier and lender requirements.
            </p>
            <div className="trust-row" aria-label="States being prepared for direct service">
              <span>WA</span>
              <p>Washington first. Additional states added only after approval.</p>
            </div>
            <p className="hero-fine-print">Approval, coverage amount, and timing are never guaranteed.</p>
          </div>
          <QualificationForm
            leadIntakeEnabled={siteConfig.leadIntakeEnabled}
            siteIsLive={siteConfig.indexable}
            configuredStates={siteConfig.configuredStates}
            referralIntakeEnabled={siteConfig.referralIntakeEnabled}
          />
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A focused process</p>
            <h2>From a lender request to a carrier decision.</h2>
          </div>
          <p>Shoreline helps organize the insurance process while the lender and carrier retain control of their requirements and decisions.</p>
        </div>
        <div className="process-grid">
          <article><span>01</span><h3>Share the timeline</h3><p>Start with the loan range, expected closing date, and state of residence—never medical records or financial documents in this form.</p></article>
          <article><span>02</span><h3>Review available paths</h3><p>Accelerated or no-exam options can depend on age, health, coverage amount, carrier rules, and state availability.</p></article>
          <article><span>03</span><h3>Coordinate next steps</h3><p>When a path is available, Shoreline helps coordinate the borrower, lender, carrier, and collateral-assignment paperwork.</p></article>
        </div>
      </section>

      <section className="clarity-section">
        <div className="clarity-card">
          <p className="eyebrow">Built for a time-sensitive requirement</p>
          <h2>A clear plan, without a false promise.</h2>
          <p>Some cases move quickly and others require traditional underwriting. A useful first conversation identifies the lender deadline, coverage need, available underwriting paths, and documentation still outstanding.</p>
          <Link className="text-link" href="/how-fast-can-i-get-life-insurance-for-a-business-loan">Understand the timing factors <span aria-hidden="true">→</span></Link>
        </div>
        <div className="principles-list">
          <article><p>01</p><h3>Lender-led requirements</h3><span>The lender decides what evidence and assignment it will accept.</span></article>
          <article><p>02</p><h3>Carrier-led underwriting</h3><span>The insurer decides eligibility, coverage, pricing, and processing time.</span></article>
          <article><p>03</p><h3>Borrower-centered coordination</h3><span>Shoreline focuses on clear next steps and appropriate follow-through.</span></article>
        </div>
      </section>

      <section className="resource-section">
        <div className="section-heading">
          <div><p className="eyebrow">Borrower library</p><h2>Start with the question your lender raised.</h2></div>
        </div>
        <div className="resource-grid">
          <Link href="/sba-7a-life-insurance-requirements"><span>Guide</span><h3>SBA 7(a) life insurance requirements</h3><p>Understand when a lender may request coverage and what the borrower should confirm.</p></Link>
          <Link href="/collateral-assignment-life-insurance-washington"><span>Washington</span><h3>Collateral assignment in Washington</h3><p>See the state licensing facts and practical coordination steps.</p></Link>
          <Link href="/how-fast-can-i-get-life-insurance-for-a-business-loan"><span>Timing</span><h3>How fast can business-loan life insurance move?</h3><p>See which underwriting, carrier, and assignment steps can affect the closing timeline.</p></Link>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Washington borrower questions</p><h2 id="faq-heading">What to know before choosing an underwriting path.</h2></div>
          <p>Start with the lender&apos;s written requirement. A producer can help coordinate the process, but the lender and carrier make the controlling decisions.</p>
        </div>
        <div className="faq-list">
          <details><summary>Does every SBA 7(a) loan require life insurance?</summary><p>No. The lender evaluates the transaction under the governing SBA guidance and should identify whether coverage is required, whose life must be insured, and what evidence it will accept.</p></details>
          <details><summary>Can an existing policy satisfy the lender?</summary><p>Possibly. Ask the lender whether it will consider the policy, required amount and duration, ownership, beneficiaries, and a collateral assignment. The carrier must also be able to record an acceptable assignment.</p></details>
          <details><summary>Can I qualify without a medical exam?</summary><p>Accelerated or no-exam pathways may be available, but they still involve underwriting. A carrier may request an exam, records, financial evidence, or a traditional review.</p></details>
          <details><summary>How quickly can collateral assignment be completed?</summary><p>Timing varies across underwriting, policy issuance, assignment processing, and lender review. No approval or closing date can be guaranteed.</p></details>
        </div>
      </section>

      <section className="compliance-section" aria-labelledby="license-heading">
        <div>
          <p className="eyebrow">Licensing transparency</p>
          <h2 id="license-heading">Verified facts, shown plainly.</h2>
          <p>Shoreline&apos;s Washington insurance producer licenses are active. California and Oregon remain unavailable until their separate business-entity, carrier-readiness, disclosure, and approval gates are documented.</p>
        </div>
        <div className="compliance-list">
          {profiles.map((profile) => (
            <article key={profile.state}>
              <span>{profile.state}</span>
              <div><h3>{profile.stateName}</h3><p>{profile.disclosure}</p></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
