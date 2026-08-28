import { describe, expect, it } from "vitest";
import { RESOURCE_ENTRIES, SEO_ROUTES } from "@/lib/content";

describe("SEO content manifest", () => {
  it("contains every required borrower route", () => {
    expect(SEO_ROUTES).toEqual([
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
    ]);
  });

  it("keeps unavailable state pages out of the public resource library", () => {
    expect(RESOURCE_ENTRIES.map((entry) => entry.href)).not.toEqual(expect.arrayContaining([
      "/collateral-assignment-life-insurance-california",
      "/collateral-assignment-life-insurance-oregon",
    ]));
  });
});
