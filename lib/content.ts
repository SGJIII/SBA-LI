import type { ContentFrontmatter } from "./types";

export function defineFrontmatter<T extends ContentFrontmatter>(frontmatter: T): T {
  return frontmatter;
}

export const RESOURCE_ENTRIES = [
  {
    category: "Interactive planner",
    href: "/sba-life-insurance-closing-planner",
    title: "Build an SBA life insurance closing plan",
    description: "Answer five private, structured questions and generate a personalized coordination checklist.",
  },
  {
    category: "SBA requirements",
    href: "/sba-7a-life-insurance-requirements",
    title: "SBA 7(a) life insurance requirements",
    description: "Understand when a lender may request coverage and what to confirm before applying.",
  },
  {
    category: "Coverage amount",
    href: "/how-much-life-insurance-is-required-for-an-sba-loan",
    title: "How much life insurance does an SBA loan require?",
    description: "Turn the lender's written condition into a clear coverage and duration request.",
  },
  {
    category: "Existing coverage",
    href: "/can-i-use-existing-life-insurance-for-an-sba-loan",
    title: "Can an existing life insurance policy work?",
    description: "Review the policy, lender condition, and carrier assignment process before replacing coverage.",
  },
  {
    category: "Assignment mechanics",
    href: "/collateral-assignment-vs-beneficiary-for-sba-loan",
    title: "Collateral assignment vs. beneficiary designation",
    description: "Learn why these are different instructions and what each party should confirm.",
  },
  {
    category: "Borrower checklist",
    href: "/sba-loan-life-insurance-checklist",
    title: "SBA loan life insurance closing checklist",
    description: "Organize the lender request, underwriting path, assignment, and closing evidence.",
  },
  {
    category: "Washington",
    href: "/collateral-assignment-life-insurance-washington",
    title: "Collateral assignment in Washington",
    description: "See Washington licensing facts and practical coordination steps.",
  },
  {
    category: "Timing",
    href: "/how-fast-can-i-get-life-insurance-for-a-business-loan",
    title: "How fast can business-loan life insurance move?",
    description: "See which underwriting, carrier, and assignment steps can affect the closing timeline.",
  },
] as const;

export const SEO_ROUTES = [
  "/sba-life-insurance-closing-planner",
  "/sba-7a-life-insurance-requirements",
  "/how-much-life-insurance-is-required-for-an-sba-loan",
  "/can-i-use-existing-life-insurance-for-an-sba-loan",
  "/collateral-assignment-vs-beneficiary-for-sba-loan",
  "/sba-loan-life-insurance-checklist",
  "/collateral-assignment-life-insurance-california",
  "/collateral-assignment-life-insurance-washington",
  "/collateral-assignment-life-insurance-oregon",
  "/how-fast-can-i-get-life-insurance-for-a-business-loan",
] as const;
