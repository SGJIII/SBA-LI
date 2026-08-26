import { describe, expect, it } from "vitest";
import { getComplianceProfiles, getProductionReadinessErrors } from "@/lib/site-config";

describe("production compliance guard", () => {
  it("does not block an inert preview", () => {
    expect(getProductionReadinessErrors({ NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "false" })).toEqual([]);
  });

  it("blocks lead intake when approvals and runtime configuration are absent", () => {
    const errors = getProductionReadinessErrors({ NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "true" });
    expect(errors).toContain("Missing CA_ENTITY_LICENSE");
    expect(errors).toContain("CA_AUTHORITY_APPROVED must be true");
    expect(errors).toContain("PRIVACY_RETENTION_APPROVED must be true");
    expect(errors).toContain("LEAD_INTAKE_ENABLED must be true");
  });

  it("allows activation only when every required field and approval is explicit", () => {
    const env = {
      NEXT_PUBLIC_LEAD_INTAKE_ENABLED: "true", NEXT_PUBLIC_SITE_INDEXABLE: "true", LEAD_INTAKE_ENABLED: "true",
      NEXT_PUBLIC_SITE_URL: "https://example.netlify.app", NEXT_PUBLIC_CALENDLY_URL: "https://calendly.com/example",
      NEXT_PUBLIC_BUSINESS_EMAIL: "hello@example.com", NEXT_PUBLIC_BUSINESS_PHONE: "+15555550111", NEXT_PUBLIC_BUSINESS_ADDRESS: "Approved address",
      CA_ENTITY_LICENSE: "CA-ENTITY", OR_ENTITY_LICENSE: "OR-ENTITY", TWILIO_ACCOUNT_SID: "sid", TWILIO_AUTH_TOKEN: "token",
      TWILIO_FROM_NUMBER: "+15555550112", TWILIO_TO_NUMBER: "+15555550113", RESEND_API_KEY: "key", RESEND_FROM_EMAIL: "hello@example.com",
      CA_AUTHORITY_APPROVED: "true", CA_APPOINTMENT_APPROVED: "true", WA_AUTHORITY_APPROVED: "true", WA_APPOINTMENT_APPROVED: "true",
      OR_AUTHORITY_APPROVED: "true", OR_APPOINTMENT_APPROVED: "true", COPY_COMPLIANCE_APPROVED: "true",
      PRIVACY_RETENTION_APPROVED: "true", REFERRAL_PROGRAM_APPROVED: "true",
    };
    expect(getProductionReadinessErrors(env)).toEqual([]);
  });

  it("keeps CA and OR individual licenses distinct from entity authority", () => {
    const profiles = getComplianceProfiles({});
    expect(profiles.find((profile) => profile.state === "CA")).toMatchObject({ individualLicense: "4488090", entityLicense: undefined });
    expect(profiles.find((profile) => profile.state === "WA")).toMatchObject({ entityLicense: "1373256", individualLicense: "1363896" });
    expect(profiles.find((profile) => profile.state === "OR")).toMatchObject({ individualLicense: "21656526", entityLicense: undefined });
  });
});
