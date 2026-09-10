import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { GuideSearch } from "@/components/GuideSearch";
import { guide, guideChapters, GUIDE_PATH, GUIDE_PDF, type GuideBlock } from "@/lib/jv-foundation";
import { getSiteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "The JV Foundation Guide: Structure, Governance & Adviser Questions",
  description: guide.description,
  alternates: { canonical: GUIDE_PATH },
  openGraph: { title: guide.title, description: guide.description, url: GUIDE_PATH, type: "article", publishedTime: guide.published, authors: ["Samuel Johnson"] },
};

function References({ refs }: { refs?: number[] }) {
  if (!refs?.length) return null;
  return <span className="guide-references"> {refs.map((reference) => <a href={`#source-${reference}`} key={reference} aria-label={`Source ${reference}`}>[{reference}]</a>)}</span>;
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "heading") return <h3>{block.text}</h3>;
  if (block.type === "paragraph") return <p>{block.text}<References refs={block.refs} /></p>;
  if (block.type === "list") return <><ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul><References refs={block.refs} /></>;
  return <><div className="guide-table" tabIndex={0} role="region" aria-label={`${block.headers.join(" and ")} table`}><table><thead><tr>{block.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{block.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={index}>{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div><References refs={block.refs} /></>;
}

export default function JVFoundationGuidePage() {
  const url = new URL(GUIDE_PATH, getSiteUrl()).toString();
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Book", name: guide.title, description: guide.description, url, inLanguage: "en-US", datePublished: guide.published, dateModified: guide.published, bookEdition: guide.edition, author: { "@type": "Person", name: "Samuel Johnson", url: new URL("/about", getSiteUrl()).toString() }, publisher: { "@type": "Organization", name: "Shoreline Brokerage Services", url: getSiteUrl() }, isAccessibleForFree: true, encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: new URL(GUIDE_PDF, getSiteUrl()).toString() }, citation: guide.sources.map((source) => ({ "@type": "CreativeWork", name: source.title, url: source.url })) }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Resources", item: new URL("/resources", getSiteUrl()).toString() }, { "@type": "ListItem", position: 2, name: "JV Foundation", item: new URL("/jv-foundation", getSiteUrl()).toString() }, { "@type": "ListItem", position: 3, name: guide.title, item: url }] }} />
    <div className="content-hero guide-hero">
      <SiteHeader compact />
      <div className="content-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/jv-foundation">JV Foundation</Link><span>/</span><span>The guide</span></nav>
        <h1>{guide.title}</h1>
        <p className="content-description">{guide.description}</p>
        <div className="guide-actions"><a className="button-link" href={GUIDE_PDF} download>Download the ebook (PDF)</a><a href="#brief-for-advisers">Go to the adviser brief</a></div>
      </div>
    </div>
    <main className="guide-shell">
      <aside><GuideSearch chapters={guideChapters} /></aside>
      <article className="guide-article" aria-label={guide.title}>
        <div className="guide-provenance"><p>Samuel Johnson · Shoreline Brokerage Services</p><p>{guide.edition} · <time dateTime={guide.published}>September 9, 2026</time></p><p>{guide.scope}</p><p>The bracketed references link to the source register below. Statutes, regulations, rulings and fact-specific opinions have different authority; chapter 13 explains those distinctions.</p></div>
        {guide.sections.map((section) => <section id={section.id} key={section.id}><h2>{section.title}</h2>{section.blocks.map((block, index) => <Block key={index} block={block} />)}</section>)}
        <section id="sources" className="guide-sources"><h2>Sources and legal authorities</h2><p>Linked source register for this edition. Recheck current law and the complete authority before taking a position. No private client materials or confidential legal opinions are reproduced.</p><ol>{guide.sources.map((source) => <li id={`source-${source.id}`} value={source.id} key={source.id}><a href={source.url}>{source.title}</a><p>{source.publisher}. {source.note}</p></li>)}</ol></section>
        <section className="guide-next"><h2>Start with your planning question.</h2><p>Use the adviser brief to organize the conversation with your team. If life insurance is part of the question, an introduction to Shoreline can establish fit and availability.</p><Link className="text-link" href="/#contact">Introduce your planning question</Link></section>
      </article>
    </main>
  </>;
}
