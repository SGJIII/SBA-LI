import type { MetadataRoute } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.indexable) {
    return { rules: { userAgent: "*", disallow: "/" }, sitemap: new URL("/sitemap.xml", getSiteUrl()).toString() };
  }
  return { rules: { userAgent: "*", allow: "/", disallow: ["/thank-you/"] }, sitemap: new URL("/sitemap.xml", getSiteUrl()).toString() };
}
