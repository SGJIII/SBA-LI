import { describe, expect, it } from "vitest";
import { getComplianceProfiles, getProductionReadinessErrors, getPublicAcceptingStates, getSiteUrl, isSiteIndexable } from "@/lib/site-config";

describe("production compliance guard", () => {
  it("does not block an inert preview", () => {
    expect(getProductionReadinessErrors({ NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "false" })).toEqual([]);
  });

  it("uses the verified custom domain and indexing on Netlify production deploys", () => {
    expect(isSiteIndexable({ CONTEXT: "production", NEXT_PUBLIC_SITE_INDEXABLE: "false" })).toBe(true);
    expect(getSiteUrl({ CONTEXT: "production", NEXT_PUBLIC_SITE_URL: "https://sbalife.netlify.app" }).toString()).toBe("https://shorelinebrokerageservices.com/");
  });

  it("blocks lead intake when approvals and runtime configuration are absent", () => {
    const errors = getProductionReadinessErrors({ NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "true" });
    expect(errors).toContain("Missing NEXT_PUBLIC_ACCEPTING_STATES");
    expect(errors).toContain("NEXT_PUBLIC_ACCEPTING_STATES must include at least one supported state");
    expect(errors).toContain("PRIVACY_RETENTION_APPROVED must be true");
    expect(errors).toContain("LEAD_INTAKE_ENABLED must be true");
  });

  it("allows Washington-only activation without CA or OR entity fields", () => {
    const env = {
      NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "true", NEXT_PUBLIC_SITE_INDEXABLE: "true", LEAD_INTAKE_ENABLED: "true",
      NEXT_PUBLIC_ACCEPTING_STATES: "WA", ACCEPTING_STATES: "WA",
      NEXT_PUBLIC_REFERRAL_INTAKE_ENABLED: "false", REFERRAL_INTAKE_ENABLED: "false",
      NEXT_PUBLIC_SITE_URL: "https://example.netlify.app", NEXT_PUBLIC_CALENDLY_URL: "https://calendly.com/example",
      NEXT_PUBLIC_BUSINESS_EMAIL: "hello@example.com", NEXT_PUBLIC_BUSINESS_PHONE: "+15555550111", NEXT_PUBLIC_BUSINESS_ADDRESS: "Approved address",
      TWILIO_ACCOUNT_SID: "sid", TWILIO_AUTH_TOKEN: "token",
      TWILIO_FROM_NUMBER: "+15555550112", TWILIO_TO_NUMBER: "+15555550113", RESEND_API_KEY: "key", RESEND_FROM_EMAIL: "hello@example.com",
      WA_AUTHORITY_APPROVED: "true", WA_APPOINTMENT_APPROVED: "true", COPY_COMPLIANCE_APPROVED: "true",
      PRIVACY_RETENTION_APPROVED: "true",
    };
    expect(getProductionReadinessErrors(env)).toEqual([]);
  });

  it("requires only the approvals and entity license for each newly activated state", () => {
    const env = {
      NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "true", NEXT_PUBLIC_SITE_INDEXABLE: "true", LEAD_INTAKE_ENABLED: "true",
      NEXT_PUBLIC_ACCEPTING_STATES: "WA,CA", ACCEPTING_STATES: "WA,CA",
      NEXT_PUBLIC_SITE_URL: "https://example.com", NEXT_PUBLIC_CALENDLY_URL: "https://calendly.com/example",
      NEXT_PUBLIC_BUSINESS_EMAIL: "hello@example.com", NEXT_PUBLIC_BUSINESS_PHONE: "+15555550111", NEXT_PUBLIC_BUSINESS_ADDRESS: "Approved address",
      TWILIO_ACCOUNT_SID: "sid", TWILIO_AUTH_TOKEN: "token", TWILIO_FROM_NUMBER: "+15555550112",
      TWILIO_TO_NUMBER: "+15555550113", RESEND_API_KEY: "key", RESEND_FROM_EMAIL: "hello@example.com",
      WA_AUTHORITY_APPROVED: "true", WA_APPOINTMENT_APPROVED: "true", COPY_COMPLIANCE_APPROVED: "true", PRIVACY_RETENTION_APPROVED: "true",
    };
    expect(getProductionReadinessErrors(env)).toEqual(expect.arrayContaining([
      "Missing CA_ENTITY_LICENSE",
      "CA_AUTHORITY_APPROVED must be true",
      "CA_APPOINTMENT_APPROVED must be true",
    ]));
    expect(getProductionReadinessErrors(env)).not.toContain("OR_AUTHORITY_APPROVED must be true");
  });

  it("exposes no accepting state until intake is enabled", () => {
    expect(getPublicAcceptingStates({ NEXT_PUBLIC_ACCEPTING_STATES: "WA" })).toEqual([]);
    expect(getPublicAcceptingStates({ NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "true", NEXT_PUBLIC_ACCEPTING_STATES: "WA" })).toEqual(["WA"]);
  });

  it("keeps CA and OR individual licenses distinct from entity authority", () => {
    const profiles = getComplianceProfiles({});
    expect(profiles.find((profile) => profile.state === "CA")).toMatchObject({ individualLicense: "4488090", entityLicense: undefined });
    expect(profiles.find((profile) => profile.state === "WA")).toMatchObject({ entityLicense: "1373256", individualLicense: "1363896", authorityApproved: true });
    expect(profiles.find((profile) => profile.state === "OR")).toMatchObject({ individualLicense: "21656526", entityLicense: undefined });
    expect(profiles.find((profile) => profile.state === "CA")?.availability).toBe("unavailable");
    expect(profiles.find((profile) => profile.state === "OR")?.availability).toBe("unavailable");
  });
});
