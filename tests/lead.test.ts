import { describe, expect, it } from "vitest";
import { validateLeadSubmission } from "@/lib/lead";
import { isDirectState } from "@/lib/site-config";

const base = {
  submissionId: "02066d89-fee9-4461-91e4-50fdf323e20e",
  loanAmountBand: "500k-1m",
  expectedClosingDate: "2026-09-15",
  state: "CA",
  fullName: "Taylor Borrower",
  businessName: "Example Company",
  email: "taylor@example.com",
  phone: "+1 555 555 0111",
  contactConsent: "true",
  privacyConsent: "true",
  referralConsent: "false",
  consentVersion: "2026-08-26",
  sourcePath: "/",
};

describe("lead validation and routing", () => {
  it("accepts a direct-state inquiry and strips unexpected sensitive fields", () => {
    const result = validateLeadSubmission({ ...base, medicalHistory: "must never persist" }, new Date("2026-08-26T12:00:00Z"));
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.route).toBe("direct");
      expect(result.data).not.toHaveProperty("medicalHistory");
    }
  });

  it("requires separate referral consent outside CA, WA, and OR", () => {
    const result = validateLeadSubmission({ ...base, state: "NY" }, new Date("2026-08-26T12:00:00Z"));
    expect(result.success).toBe(false);
    if (!result.success) expect(result.errors.join(" ")).toContain("referralConsent");
  });

  it("accepts an expressly opted-in referral inquiry", () => {
    const result = validateLeadSubmission({ ...base, state: "NY", referralConsent: "true" }, new Date("2026-08-26T12:00:00Z"));
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.route).toBe("referral-opt-in");
  });

  it("rejects a closing date in the past", () => {
    const result = validateLeadSubmission({ ...base, expectedClosingDate: "2026-08-25" }, new Date("2026-08-26T12:00:00Z"));
    expect(result.success).toBe(false);
  });

  it("routes only the three approved direct-state codes", () => {
    expect(["CA", "WA", "OR"].every(isDirectState)).toBe(true);
    expect(isDirectState("NY")).toBe(false);
  });
});
