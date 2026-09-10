import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QualificationForm } from "@/components/QualificationForm";
import { SiteHeader } from "@/components/SiteHeader";
import { ContactLink } from "@/components/ContactLink";
import { getSiteUrl, LEGAL_ENTITY, siteConfig } from "@/lib/site-config";

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": new URL("/#organization", getSiteUrl()).toString(),
    name: LEGAL_ENTITY,
    url: getSiteUrl().toString(),
    description: "Life insurance and insurance-led planning coordination for founders and business owners.",
    areaServed: { "@type": "State", name: "Washington" },
    ...(siteConfig.publicEmail ? { email: siteConfig.publicEmail } : {}),
    ...(siteConfig.publicPhone ? { telephone: siteConfig.publicPhone } : {}),
  };

  return (
    <main className="founder-home">
      <JsonLd data={[organizationSchema, {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Shoreline Brokerage Services",
        url: getSiteUrl().toString(),
      }]} />
      <section className="hero-shell founder-hero">
        <SiteHeader />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">For founders, families &amp; business owners</p>
            <h1>Life.<br />Liquidity.<br /><em>Legacy.</em></h1>
            <p className="hero-lede">You built something worth protecting. Bring your insurance, family liquidity and philanthropic goals into one coordinated conversation.</p>
            <div className="founder-actions">
              <Link className="button-link" href="#contact">Start a conversation</Link>
              <Link className="founder-secondary" href="#expertise">Explore our focus</Link>
            </div>
          </div>
          <aside className="founder-note" aria-labelledby="founder-note-title">
            <p className="eyebrow">Independent brokerage. Connected thinking.</p>
            <h2 id="founder-note-title">A policy should fit the plan.<br />Not the other way around.</h2>
            <p>Shoreline brings an insurance perspective to complex planning, working alongside your existing legal, tax, investment and financing advisers.</p>
            <ul>
              <li><span>01</span> Large-case life insurance</li>
              <li><span>02</span> Liquidity &amp; premium financing</li>
              <li><span>03</span> Charitable joint ventures</li>
            </ul>
            <Link className="founder-secondary" href="/about">Meet Samuel Johnson</Link>
          </aside>
        </div>
      </section>

      <section className="process-section" id="expertise" aria-labelledby="expertise-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Our focus</p><h2 id="expertise-heading">Complex circumstances.<br />A clear place to start.</h2></div>
          <p>For owners whose wealth, businesses and family priorities do not fit a standard insurance checklist.</p>
        </div>
        <div className="process-grid">
          <article><span>01 / Protection</span><h3>Large-case life insurance</h3><p>Life insurance in the context of estate liquidity, family protection, business succession and existing coverage. Start with the purpose, then coordinate design, underwriting and implementation.</p></article>
          <article><span>02 / Capital</span><h3>Liquidity &amp; financing</h3><p>Explore how insurance funding fits with your broader balance sheet. Where relevant, coordinate evaluation of premium-financing proposals, including Swiss-bank arrangements, with your banking and advisory team.</p><p>Compare borrowing costs, collateral requirements and exit options, not just an initial illustration.</p></article>
          <article><span>03 / Purpose</span><h3>Charitable joint ventures</h3><p>Explore how individual and charitable ownership, governance and insurance can fit within a philanthropic plan. Shoreline contributes implementation experience while your legal and tax advisers determine the structure and its treatment.</p></article>
        </div>
      </section>

      <section className="clarity-section" id="approach" aria-labelledby="approach-heading">
        <div className="clarity-card">
          <p className="eyebrow">From idea to implementation</p>
          <h2 id="approach-heading">Your advisers.<br />Working from the same plan.</h2>
          <p>The difficult part is often the space between specialists. Shoreline helps clarify the insurance objective, organize the outstanding questions and keep the case moving across the people responsible for each decision.</p>
          <Link className="text-link" href="/about">Our background &amp; approach</Link>
        </div>
        <div className="principles-list">
          <article><p>01</p><h3>Define the objective</h3><span>Understand what the family or business needs, the timing and the commitments already in place.</span></article>
          <article><p>02</p><h3>Connect the specialists</h3><span>Identify what the insurance, legal, tax and financing teams need to resolve together.</span></article>
          <article><p>03</p><h3>Carry it through</h3><span>Coordinate underwriting, documentation and implementation, with clear responsibilities and follow-through.</span></article>
        </div>
      </section>

      <section className="guide-feature home-guide" aria-labelledby="home-guide-heading">
        <div><p className="eyebrow">JV Foundation</p><h2 id="home-guide-heading">Understand the structure.<br />Ask better questions.</h2><p>A source-backed guide to charitable joint ventures, governance, family liquidity and life insurance. Written for the conversation with your independent advisers.</p></div>
        <div className="guide-actions"><Link className="button-link" href="/jv-foundation/guide">Read the guide</Link><Link className="text-link" href="/jv-foundation">Explore JV Foundation</Link></div>
      </section>

      <section className="founder-contact process-section" id="contact" aria-labelledby="contact-heading">
        <div>
          <p className="eyebrow">Founders &amp; professional advisers</p>
          <h2 id="contact-heading">Start with the question<br />you are trying to solve.</h2>
          <p>Considering a substantial life-insurance case? Working through a family liquidity or philanthropic planning question? Let&apos;s establish whether there is a useful fit.</p>
          <p>We also welcome introductions from family-office teams, estate attorneys, CPAs and private bankers looking for an insurance implementation partner.</p>
        </div>
        <div className="founder-contact-options">
          {siteConfig.calendlyUrl && <ContactLink className="button-link" href={siteConfig.calendlyUrl} destination="calendar" enabled={siteConfig.indexable}>Arrange an introduction</ContactLink>}
          {siteConfig.publicEmail && <ContactLink className="text-link" href={`mailto:${siteConfig.publicEmail}`} destination="email" enabled={siteConfig.indexable}>Email Samuel</ContactLink>}
          {!siteConfig.calendlyUrl && !siteConfig.publicEmail && <p>Contact details will appear when this site is published.</p>}
          <p className="contact-scope">Initial conversations establish fit and availability. Direct insurance inquiries are currently limited to Washington; other jurisdictions require separate verification before insurance services can be offered.</p>
          <p className="contact-scope">Please do not send medical information, account details or confidential client documents by email or through scheduling tools.</p>
        </div>
      </section>

      <section className="founder-sba process-section" aria-labelledby="sba-heading">
        <div className="founder-sba-intro">
          <p className="eyebrow">Also serving business borrowers</p>
          <h2 id="sba-heading">Life insurance for an SBA loan?</h2>
          <p>Our Washington borrower service remains available. Understand your lender&apos;s requirement, prepare for underwriting and coordinate collateral assignment.</p>
          <div className="inline-links">
            <Link className="button-link" href="/sba-life-insurance-closing-planner">Build a closing checklist</Link>
            <Link className="text-link" href="/resources">Read borrower guides</Link>
          </div>
          <p className="contact-scope">The lender and carrier determine coverage requirements, eligibility, timing and assignment acceptance.</p>
        </div>
        <QualificationForm
          leadIntakeEnabled={siteConfig.leadIntakeEnabled}
          siteIsLive={siteConfig.indexable}
          configuredStates={siteConfig.configuredStates}
          referralIntakeEnabled={siteConfig.referralIntakeEnabled}
        />
      </section>
      <section className="founder-scope">
        <p>Shoreline Brokerage Services LLC is an insurance brokerage, not a law firm, tax adviser, investment adviser or lender. Planning topics are educational; implementation depends on the individual circumstances and the applicable specialists, insurers and lenders.</p>
        <Link href="/disclosures">Licensing &amp; disclosures</Link>
      </section>
    </main>
  );
}
