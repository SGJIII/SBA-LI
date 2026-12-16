import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QualificationForm } from "@/components/QualificationForm";
import { ReadingLink } from "@/components/ReadingLink";
import { ContactLink } from "@/components/ContactLink";
import { getSiteUrl, LEGAL_ENTITY, siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "InsuranceAgency",
        name: LEGAL_ENTITY, url: getSiteUrl().toString(),
        description: "Life insurance for families, collectors and business owners. Coverage reviews and premium financing comparisons.",
      }} />
      <section className="sound" aria-labelledby="headline">
        <div className="wrap">
          <div className="opening">
            <h1 id="headline">Life insurance for <em>collectors.</em></h1>
            <p>We help families explore whether fine art or jewelry could serve as collateral when financing life insurance premiums.</p>
            <ReadingLink href="/premium-financing">Explore premium financing</ReadingLink>
          </div>
        </div>
      </section>

      <section className="feature wrap" aria-labelledby="collection-title">
        <div className="gem" aria-hidden="true" />
        <div className="copy">
          <p className="eyebrow">The collection</p>
          <h2 id="collection-title">Keeping a collection in the family</h2>
          <p>If your heirs need cash to settle an estate, selling a painting on a deadline may be a poor choice. Life insurance can give them time to decide what to keep. But how do you pay the premiums today?</p>
          <p>In some cases, a specialist bank may consider a collection as security for a letter of credit. If the premium lender accepts the letter, you may be able to borrow for premiums without selling a piece up front.</p>
          <p>Borrowing carries interest and fees. A lender may require more collateral, and you could lose pledged pieces if you default.</p>
          <ReadingLink href="/premium-financing#example">See how a family might compare options</ReadingLink>
        </div>
      </section>

      <section className="practice band" id="expertise" aria-labelledby="expertise-heading">
        <div className="wrap split">
          <div><p className="eyebrow">Our practice</p>
            <h2 id="expertise-heading">Life insurance for families and business owners</h2>
            <ReadingLink href="/about">Meet the brokerage</ReadingLink>
          </div>
          <div className="questions">
            <details open>
              <summary>Family and estate needs</summary>
              <p>Who would need cash, how much, and when? We compare that amount with existing policies and other funds your family expects to have available.</p>
            </details>
            <details>
              <summary>Business succession</summary>
              <p>When a partner dies, the surviving owners may have to buy shares from the family. We work with you and your advisers to compare the agreement’s payment terms with the coverage in place.</p>
            </details>
            <details>
              <summary>Existing policies</summary>
              <p>We can help you request an updated illustration from the insurer. Together we look at future premiums, guarantees and what could change if the policy earns less than projected.</p>
            </details>
            <details>
              <summary>Business loan requirements</summary>
              <p>Start with the lender’s written request. We can review whether a policy you already own might meet the requirement. The lender decides what it will accept.</p>
              <Link href="#borrowers">View borrower resources</Link>
            </details>
          </div>
        </div>
      </section>

      <section className="conversation wrap split" id="contact" aria-labelledby="contact-heading">
        <div>
          <p className="eyebrow">Contact Shoreline</p>
          <h2 id="contact-heading">Talk through a case</h2>
          <p>If you’re calling for yourself or advising a family, start with the state, the reason for coverage and the question you want to resolve.</p>
        </div>
        <div className="ways">
          {siteConfig.calendlyUrl && <ContactLink className="button-link" href={siteConfig.calendlyUrl} destination="calendar" enabled={siteConfig.indexable}>Schedule a conversation</ContactLink>}
          {siteConfig.publicEmail && <ContactLink className="under" href={`mailto:${siteConfig.publicEmail}`} destination="email" enabled={siteConfig.indexable}>{siteConfig.publicEmail}</ContactLink>}
          {!siteConfig.publicEmail && !siteConfig.calendlyUrl && <p>Scheduling and email are unavailable in this preview.</p>}
          <p className="scope">Please keep names of clients, medical records, account details and appraisals out of emails and calendar notes. Insurance services depend on state licensing and carrier authorization.</p>
        </div>
      </section>

      <section className="borrowers" id="borrowers" aria-labelledby="sba-heading">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Business borrowers</p>
            <h2 id="sba-heading">Has your lender asked for life insurance?</h2>
            <p>Use the closing planner to organize your lender’s requirements. The separate inquiry form is for Washington borrowers only.</p>
            <ReadingLink href="/sba-life-insurance-closing-planner">Build a closing checklist</ReadingLink>
            <ReadingLink href="/resources#borrower-guides">Read the borrower guides</ReadingLink>
          </div>
          <QualificationForm leadIntakeEnabled={siteConfig.leadIntakeEnabled} siteIsLive={siteConfig.indexable} configuredStates={siteConfig.configuredStates} referralIntakeEnabled={siteConfig.referralIntakeEnabled} />
        </div>
      </section>
    </main>
  );
}
