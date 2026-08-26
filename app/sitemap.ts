import type { MetadataRoute } from "next";
import { SEO_ROUTES } from "@/lib/content";
import { getComplianceProfiles, getSiteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const acceptingStates = new Set(getComplianceProfiles().filter((profile) => profile.availability === "accepting").map((profile) => profile.state));
  const routes = [
    "/",
    ...SEO_ROUTES.filter((route) => {
      if (route.endsWith("-california")) return acceptingStates.has("CA");
      if (route.endsWith("-oregon")) return acceptingStates.has("OR");
      return true;
    }),
    "/privacy",
    "/terms",
    "/disclosures",
  ];
  return routes.map((route, index) => ({
    url: new URL(route, origin).toString(),
    lastModified: new Date("2026-08-26T00:00:00.000Z"),
    changeFrequency: index === 0 ? "monthly" : "yearly",
    priority: index === 0 ? 1 : route.startsWith("/collateral") || route.startsWith("/sba") ? 0.8 : 0.5,
  }));
}
