import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
export const metadata: Metadata = {
  title: "About Shoreline Brokerage Services",
  description: "Life insurance brokerage services with Samuel Johnson.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Shoreline Brokerage Services", description: "Life insurance for individuals, families and business owners.", url: "/about" },
};
export default function AboutPage() {
  return <>
    <div className="content-hero"><SiteHeader compact /><div className="content-hero-inner">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>About</span></nav>
      <p className="eyebrow">About Shoreline</p><h1>A straightforward approach to life insurance.</h1>
      <p className="content-description">Information and application support for individuals, families and business owners.</p>
    </div></div>
    <main className="about-shell">
      <section className="about-intro" aria-labelledby="about-shoreline">
        <div><p className="eyebrow">The brokerage</p><h2 id="about-shoreline">Shoreline Brokerage Services LLC</h2></div>
        <div><p>Shoreline helps people discuss their life insurance needs, review available policy options and navigate the application process.</p><p>We focus on explaining policy terms, premiums and underwriting requirements so you can make an informed decision.</p></div>
      </section>
      <section className="credential-panel" id="samuel-g-johnson" aria-labelledby="about-samuel">
        <div><p className="eyebrow">Founder</p><h2 id="about-samuel">Samuel G. Johnson</h2></div>
        <div><p>Samuel is the founder of Shoreline Brokerage Services LLC and the contact for insurance inquiries.</p><p>Services depend on applicable state licensing and carrier authorization. Please confirm availability before submitting an application.</p><p>Washington license references: Shoreline Brokerage Services LLC, <strong>1373256</strong>; Samuel G. Johnson, <strong>1363896</strong>. Current status can be checked through the <a href="https://www.insurance.wa.gov/agent-and-company-lookup-tool" target="_blank" rel="noreferrer">Washington Office of the Insurance Commissioner</a>.</p></div>
      </section>
      <section className="role-grid" aria-label="What to expect">
        <article><span>01</span><h2>Your needs</h2><p>Discuss your coverage goals, budget and existing policies.</p></article>
        <article><span>02</span><h2>Your options</h2><p>Review policy terms and costs. Coverage is subject to the insurer's underwriting and approval.</p></article>
        <article><span>03</span><h2>Your application</h2><p>Receive help with application steps and insurer requests.</p></article>
      </section>
      <section className="review-standard"><p className="eyebrow">Scope of services</p><h2>Insurance brokerage services.</h2><p>Shoreline does not provide legal, tax or investment advice. Educational information does not replace advice from your own qualified professionals or the terms of an insurance policy.</p><div className="inline-links"><Link className="button-link" href="/#contact">Contact us</Link><Link href="/disclosures">Licensing disclosures</Link></div></section>
    </main>
  </>;
}
