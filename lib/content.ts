import type { ContentFrontmatter } from "./types";

export function defineFrontmatter<T extends ContentFrontmatter>(frontmatter: T): T {
  return frontmatter;
}

export const SEO_ROUTES = [
  "/sba-7a-life-insurance-requirements",
  "/collateral-assignment-life-insurance-california",
  "/collateral-assignment-life-insurance-washington",
  "/collateral-assignment-life-insurance-oregon",
  "/how-fast-can-i-get-life-insurance-for-a-business-loan",
] as const;
