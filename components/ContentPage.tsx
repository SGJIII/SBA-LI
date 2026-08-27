import Link from "next/link";
import type { ContentFrontmatter } from "@/lib/types";
import { JsonLd } from "./JsonLd";
import { SiteHeader } from "./SiteHeader";
import { getSiteUrl, PRODUCER_NAME } from "@/lib/site-config";

export function ContentPage({
  frontmatter,
  children,
}: {
  frontmatter: ContentFrontmatter;
  children: React.ReactNode;
}) {
  const url = new URL(frontmatter.canonical, getSiteUrl()).toString();
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: frontmatter.title,
    description: frontmatter.description,
    dateModified: frontmatter.lastReviewed,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: PRODUCER_NAME, url: new URL("/about", getSiteUrl()).toString() },
    publisher: { "@type": "Organization", name: "Shoreline Brokerage Services LLC" },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getSiteUrl().toString() },
      { "@type": "ListItem", position: 2, name: "Resources", item: new URL("/resources", getSiteUrl()).toString() },
      { "@type": "ListItem", position: 3, name: frontmatter.title, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <div className="content-hero">
        <SiteHeader compact />
        <div className="content-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span>Article</span>
          </nav>
          <p className="eyebrow">Borrower resource</p>
          <h1>{frontmatter.title}</h1>
          <p className="content-description">{frontmatter.description}</p>
          <p className="article-byline">Written and reviewed by <Link href="/about">{PRODUCER_NAME}</Link> · Updated {frontmatter.lastReviewed}</p>
        </div>
      </div>
      <main className="article-shell">
        <article className="article-body">{children}</article>
        <aside className="article-aside">
          <div className="aside-card">
            <p className="eyebrow">Review your timeline</p>
            <h2>Start with four practical details.</h2>
            <p>Loan range, closing date, state of residence, and preferred contact information.</p>
            <Link className="button-link" href="/#qualification">Check state availability</Link>
          </div>
          <div className="source-card">
            <p className="source-title">Official sources</p>
            <ul>
              {frontmatter.sources.map((source) => (
                <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
              ))}
            </ul>
            <p>Last reviewed {frontmatter.lastReviewed} · {frontmatter.sopVersion}</p>
          </div>
        </aside>
      </main>
    </>
  );
}
