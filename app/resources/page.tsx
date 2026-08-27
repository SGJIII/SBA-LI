import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { RESOURCE_ENTRIES } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "SBA Life Insurance Resources for Borrowers",
  description: "Source-backed borrower guides for SBA loan life insurance, coverage amounts, existing policies, collateral assignment, and closing timelines.",
  alternates: { canonical: "/resources" },
  openGraph: { title: "SBA Life Insurance Resources for Borrowers", description: "Practical, source-backed guidance for lender-requested life insurance and collateral assignment.", url: "/resources" },
};

export default function ResourcesPage() {
  const url = new URL("/resources", getSiteUrl()).toString();
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SBA Life Insurance Resources for Borrowers",
    description: metadata.description,
    url,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: RESOURCE_ENTRIES.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.title,
        url: new URL(entry.href, getSiteUrl()).toString(),
      })),
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className="content-hero resource-hero">
        <SiteHeader compact />
        <div className="content-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Resources</span></nav>
          <p className="eyebrow">Borrower library</p>
          <h1>SBA life insurance resources.</h1>
          <p className="content-description">Start with the lender&apos;s written condition, then use these guides to organize the coverage, underwriting, assignment, and evidence questions that follow.</p>
        </div>
      </div>
      <main className="resource-index">
        <div className="resource-index-intro">
          <p className="eyebrow">Practical, not promotional</p>
          <h2>One focused answer per page.</h2>
          <p>Each guide is written for a real borrower decision, reviewed against official sources, and updated when the governing guidance changes.</p>
        </div>
        <div className="resource-list">
          {RESOURCE_ENTRIES.map((resource, index) => (
            <Link href={resource.href} key={resource.href}>
              <span className="resource-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="resource-category">{resource.category}</span>
              <h2>{resource.title}</h2>
              <p>{resource.description}</p>
              <span className="resource-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        <section className="download-callout">
          <div><p className="eyebrow">Take it to the lender</p><h2>A one-page closing checklist.</h2><p>Use the printable checklist to capture the requirement, policy details, assignment steps, and evidence without placing sensitive records in an unsecured channel.</p></div>
          <a className="button-link" href="/downloads/sba-life-insurance-borrower-checklist.pdf" download>Download the PDF checklist</a>
        </section>
      </main>
    </>
  );
}
