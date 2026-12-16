import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RESOURCE_ENTRIES } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Life Insurance Resources",
  description: "Premium financing for collectors and guides to life insurance for business loans.",
  alternates: { canonical: "/resources" },
  openGraph: { title: "Planning Resources | Shoreline", description: "Practical life insurance information.", url: "/resources" },
};

export default function ResourcesPage() {
  const url = new URL("/resources", getSiteUrl()).toString();
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Shoreline Planning Resources",
    description: metadata.description,
    url,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [{ title: "Using a collection as collateral", href: "/premium-financing" }, ...RESOURCE_ENTRIES].map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.title,
        url: new URL(entry.href, getSiteUrl()).toString(),
      })),
    },
  };

  return (
    <main>
      <JsonLd data={schema} />
      <div className="content-hero resource-hero">
        <div className="content-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Resources</span></nav>
          <h1>Life insurance resources</h1>
          <p className="content-description">Read about financing premiums, or find out what a lender needs before closing a business loan.</p>
        </div>
      </div>
      <div className="resource-index">
        <Link href="/premium-financing" className="featured-guide">
          <div className="gem" aria-hidden="true" />
          <div><p className="eyebrow">For collectors</p><h2>Using a collection as collateral</h2>
            <p>Compare two ways to pay for the same policy and see what to ask before pledging art or jewelry.</p>
            <span className="under">Read the financing guide</span>
          </div>
        </Link>
        <div className="resource-index-intro" id="borrower-guides">
          <p className="eyebrow">For borrowers</p>
          <h2>SBA life insurance guides</h2>
          <p>These guides provide general background. Confirm current requirements with your lender and insurer.</p>
        </div>
        <div className="resource-list">
          {RESOURCE_ENTRIES.map((resource, index) => (
            <Link href={resource.href} key={resource.href}>
              <span className="resource-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="resource-category">{resource.category}</span>
              <h2>{resource.title}</h2>
              <p>{resource.description}</p>
            </Link>
          ))}
        </div>
        <section className="download-callout">
          <div><p className="eyebrow">For your records</p><h2>A one-page closing checklist</h2><p>Print a copy to keep track of the policy, the collateral assignment and proof of coverage.</p></div>
          <a className="button-link" href="/downloads/sba-life-insurance-borrower-checklist.pdf" download>Download the PDF checklist</a>
        </section>
      </div>
    </main>
  );
}
