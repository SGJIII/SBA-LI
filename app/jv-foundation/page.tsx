import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { guide, GUIDE_PATH, GUIDE_PDF } from "@/lib/jv-foundation";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "JV Foundation: Charitable Joint Venture Planning",
  description: "Explore charitable joint ventures, 98/2 ownership, donor loans, governance and insurance. An educational library for informed conversations with independent advisers.",
  alternates: { canonical: "/jv-foundation" },
  openGraph: { title: "JV Foundation | Shoreline", description: "Charitable joint ventures, explained for the adviser conversation.", url: "/jv-foundation", type: "website" },
};

export default function JVFoundationPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "JV Foundation", url: new URL("/jv-foundation", getSiteUrl()).toString(), description: metadata.description, hasPart: { "@type": "Book", name: guide.title, url: new URL(GUIDE_PATH, getSiteUrl()).toString(), isAccessibleForFree: true } }} />
    <div className="content-hero">
      <SiteHeader compact />
      <div className="content-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/resources">Resources</Link><span>/</span><span>JV Foundation</span></nav>
        <h1>JV Foundation.</h1>
        <p className="content-description">A clearer conversation about charitable ownership, family liquidity and the responsibilities that connect them.</p>
      </div>
    </div>
    <main className="jv-library">
      <section className="jv-introduction">
        <h2>A planning subject, not a promise.</h2>
        <p>We use JV Foundation as an educational category for charitable joint-venture planning. It is not a separate legal entity type, tax exemption or IRS-approved product. A 98/2 ownership illustration is a starting point for analysis, not a safe harbor.</p>
        <p>The objective is to help you understand the questions, assemble the facts and speak productively with your own legal, tax, insurance and financial advisers.</p>
      </section>
      <section className="guide-feature" aria-labelledby="guide-title">
        <div><h2 id="guide-title">{guide.title}</h2><p>{guide.description}</p><p>Fourteen chapters, 38 source references, illustrative economics and a brief you can take to your advisers. Read without registering or download the complete book.</p></div>
        <div className="guide-actions"><Link className="button-link" href={GUIDE_PATH}>Read the guide</Link><a className="text-link" href={GUIDE_PDF} download>Download the ebook (PDF)</a></div>
      </section>
      <section className="jv-introduction"><h2>Inside the guide</h2><ol className="guide-chapter-list">{guide.sections.map((section) => <li key={section.id}><Link href={`${GUIDE_PATH}#${section.id}`}>{section.title.replace(/^\d+\. /, "")}</Link></li>)}</ol></section>
      <p className="guide-scope">{guide.scope}</p>
    </main>
  </>;
}
