import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteFooter } from "@/components/SiteFooter";
import { assertProductionReady, getSiteUrl, siteConfig } from "@/lib/site-config";
import "./globals.css";

assertProductionReady();

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Life Insurance, Liquidity & Legacy | Shoreline", template: "%s | Shoreline" },
  description: "Insurance-led planning for founders and business owners, including large-case life insurance, liquidity, premium financing and charitable joint ventures.",
  applicationName: "Shoreline Brokerage Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Shoreline Brokerage Services",
    title: "Life Insurance, Liquidity & Legacy",
    description: "Life insurance and coordinated planning for founders, families and business owners.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Life Insurance, Liquidity & Legacy",
    description: "Life insurance and coordinated planning for founders, families and business owners.",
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
        <div id="main-content">{children}</div>
        <SiteFooter />
        {siteConfig.indexable && <GoogleAnalytics />}
      </body>
    </html>
  );
}
