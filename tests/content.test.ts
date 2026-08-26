import { describe, expect, it } from "vitest";
import { SEO_ROUTES } from "@/lib/content";

describe("SEO content manifest", () => {
  it("contains every required borrower route", () => {
    expect(SEO_ROUTES).toEqual([
      "/sba-7a-life-insurance-requirements",
      "/collateral-assignment-life-insurance-california",
      "/collateral-assignment-life-insurance-washington",
      "/collateral-assignment-life-insurance-oregon",
      "/how-fast-can-i-get-life-insurance-for-a-business-loan",
    ]);
  });
});
