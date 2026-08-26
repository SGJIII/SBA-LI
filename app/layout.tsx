import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { assertProductionReady, getSiteUrl, siteConfig } from "@/lib/site-config";
import "./globals.css";

assertProductionReady();

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "SBA Life Insurance Guidance | Shoreline Brokerage Services", template: "%s | Shoreline Brokerage Services" },
  description: "Explore collateral-assignment life insurance options for an SBA loan with Shoreline Brokerage Services.",
  applicationName: "Shoreline Brokerage Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Shoreline Brokerage Services",
    title: "SBA Life Insurance Guidance",
    description: "Practical guidance for business borrowers navigating lender-requested life insurance.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "SBA Life Insurance Guidance",
    description: "Practical guidance for business borrowers navigating lender-requested life insurance.",
  },
  robots: siteConfig.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, noarchive: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {!siteConfig.leadIntakeEnabled && (
          <aside className="preview-bar" aria-label="Preview status">Review preview · Online inquiries are not being accepted</aside>
        )}
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
