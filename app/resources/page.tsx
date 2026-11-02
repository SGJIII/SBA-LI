import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { RESOURCE_ENTRIES } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Life Insurance Resources",
  description: "General information about life insurance applications and business-loan coverage requirements.",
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
          <h1>A more informed conversation.</h1>
          <p className="content-description">Understand the moving parts, identify the right questions and bring a clearer brief to your advisers.</p>
        </div>
      </div>
      <main className="resource-index">
        <div className="resource-index-intro">
          <p className="eyebrow">Practical, not promotional</p>
          <h2>SBA life insurance resources.</h2>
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
          <div><p className="eyebrow">Take it to the lender</p><h2>A one-page closing checklist.</h2><p>Use the printable checklist to capture the requirement, policy details, assignment steps, and evidence without placing sensitive records in an unsecured channel.</p></div>
          <a className="button-link" href="/downloads/sba-life-insurance-borrower-checklist.pdf" download>Download the PDF checklist</a>
        </section>
      </main>
    </>
  );
}
