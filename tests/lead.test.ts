import { describe, expect, it } from "vitest";
import { validateLeadSubmission } from "@/lib/lead";
import { isAcceptingState } from "@/lib/site-config";

const base = {
  submissionId: "02066d89-fee9-4461-91e4-50fdf323e20e",
  loanAmountBand: "500k-1m",
  expectedClosingDate: "2026-09-15",
  state: "WA",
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
    const result = validateLeadSubmission(
      { ...base, medicalHistory: "must never persist" },
      new Date("2026-08-26T12:00:00Z"),
      { LEAD_INTAKE_ENABLED: "true", ACCEPTING_STATES: "WA" },
    );
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.route).toBe("direct");
      expect(result.data).not.toHaveProperty("medicalHistory");
    }
  });

  it("rejects every non-Washington inquiry when referral intake is disabled", () => {
    const result = validateLeadSubmission(
      { ...base, state: "NY" },
      new Date("2026-08-26T12:00:00Z"),
      { LEAD_INTAKE_ENABLED: "true", ACCEPTING_STATES: "WA", REFERRAL_INTAKE_ENABLED: "false" },
    );
    expect(result.success).toBe(false);
    if (!result.success) expect(result.errors.join(" ")).toContain("not accepting inquiries");
  });

  it("accepts an expressly opted-in referral only when referral intake is enabled", () => {
    const result = validateLeadSubmission(
      { ...base, state: "NY", referralConsent: "true" },
      new Date("2026-08-26T12:00:00Z"),
      { LEAD_INTAKE_ENABLED: "true", ACCEPTING_STATES: "WA", REFERRAL_INTAKE_ENABLED: "true" },
    );
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.route).toBe("referral-opt-in");
  });

  it("rejects a closing date in the past", () => {
    const result = validateLeadSubmission(
      { ...base, expectedClosingDate: "2026-08-25" },
      new Date("2026-08-26T12:00:00Z"),
      { LEAD_INTAKE_ENABLED: "true", ACCEPTING_STATES: "WA" },
    );
    expect(result.success).toBe(false);
  });

  it("routes only explicitly accepting state codes", () => {
    expect(isAcceptingState("WA", ["WA"])).toBe(true);
    expect(isAcceptingState("CA", ["WA"])).toBe(false);
    expect(isAcceptingState("OR", ["WA"])).toBe(false);
  });
});
