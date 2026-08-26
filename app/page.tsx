import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QualificationForm } from "@/components/QualificationForm";
import { SiteHeader } from "@/components/SiteHeader";
import { getComplianceProfiles, getSiteUrl, LEGAL_ENTITY, siteConfig } from "@/lib/site-config";

export default function Home() {
  const profiles = getComplianceProfiles();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: LEGAL_ENTITY,
    url: getSiteUrl().toString(),
    description: "Insurance brokerage guidance for business borrowers navigating lender-requested life insurance.",
  };

  return (
    <main>
      <JsonLd data={organizationSchema} />
      <section className="hero-shell">
        <SiteHeader />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Life insurance for SBA borrowers</p>
            <h1>Keep your SBA closing moving forward.</h1>
            <p className="hero-lede">
              Explore collateral-assignment life insurance with a licensed specialist.
              Accelerated and no-medical-exam pathways may be available, subject to
              carrier eligibility and underwriting.
            </p>
            <div className="trust-row" aria-label="States being prepared for direct service">
              <span>WA</span>
              <p>Washington first. Additional states added only after approval.</p>
            </div>
            <p className="hero-fine-print">Approval, coverage amount, and timing are never guaranteed.</p>
          </div>
          <QualificationForm
            leadIntakeEnabled={siteConfig.leadIntakeEnabled}
            configuredStates={siteConfig.configuredStates}
            referralIntakeEnabled={siteConfig.referralIntakeEnabled}
          />
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A focused process</p>
            <h2>From lender request to a carrier decision.</h2>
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
          <Link href="/collateral-assignment-life-insurance-california"><span>California</span><h3>Collateral assignment in California</h3><p>Review the process and the disclosures that apply to this preview.</p></Link>
          <Link href="/collateral-assignment-life-insurance-washington"><span>Washington</span><h3>Collateral assignment in Washington</h3><p>See the state licensing facts and practical coordination steps.</p></Link>
          <Link href="/collateral-assignment-life-insurance-oregon"><span>Oregon</span><h3>Collateral assignment in Oregon</h3><p>Learn what to prepare without sending sensitive records through the site.</p></Link>
        </div>
      </section>

      <section className="compliance-section" aria-labelledby="license-heading">
        <div>
          <p className="eyebrow">Licensing transparency</p>
          <h2 id="license-heading">Verified facts, shown plainly.</h2>
          <p>Washington is the first planned service state. California and Oregon remain unavailable until their separate business-entity, carrier-readiness, disclosure, and approval gates are documented.</p>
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
