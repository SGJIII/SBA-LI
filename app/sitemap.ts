import type { MetadataRoute } from "next";
import { SEO_ROUTES } from "@/lib/content";
import { getComplianceProfiles, getSiteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const acceptingStates = new Set(getComplianceProfiles().filter((profile) => profile.availability === "accepting").map((profile) => profile.state));
  const routes = [
    "/",
    "/about",
    "/resources",
    "/jv-foundation",
    "/jv-foundation/guide",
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
    lastModified: new Date(["/", "/resources", "/jv-foundation", "/jv-foundation/guide"].includes(route) ? "2026-09-09T00:00:00.000Z" : route === "/about" ? "2026-09-08T00:00:00.000Z" : "2026-08-28T00:00:00.000Z"),
    changeFrequency: index === 0 || route === "/resources" ? "monthly" : "yearly",
    priority: index === 0 ? 1 : route === "/resources" ? 0.9 : SEO_ROUTES.includes(route as (typeof SEO_ROUTES)[number]) ? 0.8 : 0.5,
  }));
}
