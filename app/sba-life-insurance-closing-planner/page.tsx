import type { Metadata } from "next";
import Link from "next/link";
import { ClosingPlanner } from "@/components/ClosingPlanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl, PRODUCER_NAME } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Free SBA Life Insurance Closing Planner",
  description: "Build a private, personalized checklist for an SBA loan life insurance requirement, underwriting timeline, existing policy review, and collateral assignment.",
  alternates: { canonical: "/sba-life-insurance-closing-planner" },
  openGraph: {
    title: "Free SBA Life Insurance Closing Planner",
    description: "Turn a lender's life insurance condition into a practical, private closing checklist.",
    url: "/sba-life-insurance-closing-planner",
  },
};

export default function ClosingPlannerPage() {
  const url = new URL("/sba-life-insurance-closing-planner", getSiteUrl()).toString();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "SBA Life Insurance Closing Planner",
      description: metadata.description,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Person", name: PRODUCER_NAME, url: new URL("/about", getSiteUrl()).toString() },
      provider: { "@type": "Organization", name: "Shoreline Brokerage Services LLC", url: getSiteUrl().toString() },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: getSiteUrl().toString() },
        { "@type": "ListItem", position: 2, name: "Resources", item: new URL("/resources", getSiteUrl()).toString() },
        { "@type": "ListItem", position: 3, name: "Closing Planner", item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <div className="content-hero planner-hero">
        <SiteHeader compact />
        <section className="content-hero-inner" aria-labelledby="closing-planner-title">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span>Closing planner</span></nav>
          <p className="eyebrow">Free Washington borrower tool</p>
          <h1 id="closing-planner-title">SBA life insurance closing planner.</h1>
          <p className="content-description">Turn the lender&apos;s written condition into an ordered checklist for coverage review, underwriting, collateral assignment, and closing evidence.</p>
          <div className="planner-trust-row" aria-label="Planner privacy details">
            <span>No account</span><span>No medical questions</span><span>No answers transmitted</span>
          </div>
        </section>
      </div>

      <main className="planner-page">
        <section className="planner-intro" aria-labelledby="planner-intro-title">
          <div><p className="eyebrow">Plan before you transmit</p><h2 id="planner-intro-title">Five details. One practical sequence.</h2></div>
          <div>
            <p>The planner runs entirely in your browser. It does not ask for your name, health history, date of birth, Social Security number, financial statements, policy documents, or lender files.</p>
            <p>Its output is educational. Your lender controls the closing condition and acceptable evidence; the carrier controls eligibility, coverage, pricing, and assignment processing.</p>
          </div>
        </section>

        <ClosingPlanner />

        <section className="planner-explainer" aria-labelledby="planner-explainer-title">
          <div>
            <p className="eyebrow">What the planner can do</p>
            <h2 id="planner-explainer-title">Organize the handoffs.</h2>
          </div>
          <div className="planner-explainer-grid">
            <article><span>01</span><h3>Lender</h3><p>Clarify the insured person, amount, duration, assignee information, deadline, and acceptable closing evidence.</p></article>
            <article><span>02</span><h3>Carrier</h3><p>Confirm the underwriting path, policy status, assignment form, processing sequence, and acknowledgment.</p></article>
            <article><span>03</span><h3>Borrower</h3><p>Keep the parties aligned, use secure channels for sensitive records, and avoid changing existing coverage prematurely.</p></article>
          </div>
        </section>

        <section className="planner-sources">
          <div><p className="eyebrow">Continue your research</p><h2>Read the requirement behind the checklist.</h2></div>
          <div className="planner-source-links">
            <Link href="/sba-7a-life-insurance-requirements">SBA 7(a) life insurance requirements <span aria-hidden="true">→</span></Link>
            <Link href="/can-i-use-existing-life-insurance-for-an-sba-loan">Using an existing policy <span aria-hidden="true">→</span></Link>
            <Link href="/collateral-assignment-vs-beneficiary-for-sba-loan">Assignment vs. beneficiary status <span aria-hidden="true">→</span></Link>
            <Link href="/how-fast-can-i-get-life-insurance-for-a-business-loan">Timing factors <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
    </>
  );
}
