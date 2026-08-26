import type { MetadataRoute } from "next";
import { SEO_ROUTES } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const routes = ["/", ...SEO_ROUTES, "/privacy", "/terms", "/disclosures"];
  return routes.map((route, index) => ({
    url: new URL(route, origin).toString(),
    lastModified: new Date("2026-08-26T00:00:00.000Z"),
    changeFrequency: index === 0 ? "monthly" : "yearly",
    priority: index === 0 ? 1 : route.startsWith("/collateral") || route.startsWith("/sba") ? 0.8 : 0.5,
  }));
}
