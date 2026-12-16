import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteFooter } from "@/components/SiteFooter";
import { assertProductionReady, getSiteUrl, siteConfig } from "@/lib/site-config";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

assertProductionReady();

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Life Insurance for Collectors and Families | Shoreline", template: "%s | Shoreline" },
  description: "Life insurance for families, collectors and business owners. Explore how a collection might support a letter of credit for premium financing.",
  applicationName: "Shoreline Brokerage Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Shoreline Brokerage Services",
    title: "Life Insurance for Collectors and Families",
    description: "Life insurance for families, collectors and business owners. Explore how a collection might support a letter of credit for premium financing.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Life Insurance for Collectors and Families",
    description: "Life insurance for families, collectors and business owners. Explore how a collection might support a letter of credit for premium financing.",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: siteConfig.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, noarchive: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {!siteConfig.indexable && (
          <aside className="preview-bar" aria-label="Preview status">Review preview · Online inquiries are not being accepted</aside>
        )}
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <SiteFooter />
        {siteConfig.indexable && <GoogleAnalytics />}
      </body>
    </html>
  );
}
