import type { ComplianceProfile, LicensedState } from "./types";

export const LEGAL_ENTITY = "Shoreline Brokerage Services LLC";
export const PRODUCER_NAME = "Samuel G. Johnson";
export const REVIEWED_AT = "2026-08-26";
export const DIRECT_STATES = ["CA", "WA", "OR"] as const;
type Env = Record<string, string | undefined>;

export function isDirectState(state: string): state is LicensedState {
  return DIRECT_STATES.includes(state as LicensedState);
}

export function getSiteUrl(env: Env = process.env): URL {
  const value = env.NEXT_PUBLIC_SITE_URL || env.URL || "https://sba-li.netlify.app";
  try {
    return new URL(value);
  } catch {
    return new URL("https://sba-li.netlify.app");
  }
}

export function getComplianceProfiles(env: Env = process.env): ComplianceProfile[] {
  const accepting = env.NEXT_PUBLIC_LEAD_INTAKE_ENABLED === "true";
  const address = env.NEXT_PUBLIC_BUSINESS_ADDRESS;

  return [
    {
      state: "CA",
      stateName: "California",
      availability: accepting ? "accepting" : "preview",
      legalEntity: LEGAL_ENTITY,
      entityLicense: env.CA_ENTITY_LICENSE,
      individualProducer: PRODUCER_NAME,
      individualLicense: "4488090",
      domicile: "Washington",
      principalPlaceOfBusiness: address,
      authorityApproved: env.CA_AUTHORITY_APPROVED === "true",
      appointmentApproved: env.CA_APPOINTMENT_APPROVED === "true",
      reviewedAt: REVIEWED_AT,
      disclosure: "California life insurance producer license 4488090 is held by Samuel G. Johnson. Entity authority must be verified before public intake.",
    },
    {
      state: "WA",
      stateName: "Washington",
      availability: accepting ? "accepting" : "preview",
      legalEntity: LEGAL_ENTITY,
      entityLicense: "1373256",
      individualProducer: PRODUCER_NAME,
      individualLicense: "1363896",
      domicile: "Washington",
      principalPlaceOfBusiness: address,
      authorityApproved: env.WA_AUTHORITY_APPROVED === "true",
      appointmentApproved: env.WA_APPOINTMENT_APPROVED === "true",
      reviewedAt: REVIEWED_AT,
      disclosure: "Washington insurance producer: Shoreline Brokerage Services LLC, entity license 1373256; Samuel G. Johnson, individual license 1363896.",
    },
    {
      state: "OR",
      stateName: "Oregon",
      availability: accepting ? "accepting" : "preview",
      legalEntity: LEGAL_ENTITY,
      entityLicense: env.OR_ENTITY_LICENSE,
      individualProducer: PRODUCER_NAME,
      individualLicense: "21656526",
      domicile: "Washington",
      principalPlaceOfBusiness: address,
      authorityApproved: env.OR_AUTHORITY_APPROVED === "true",
      appointmentApproved: env.OR_APPOINTMENT_APPROVED === "true",
      reviewedAt: REVIEWED_AT,
      disclosure: "Oregon life insurance producer license 21656526 is held by Samuel G. Johnson. Entity authority must be verified before public intake.",
    },
  ];
}

export function getProductionReadinessErrors(env: Env): string[] {
  if (env.NEXT_PUBLIC_LEAD_INTAKE_ENABLED !== "true") return [];

  const required = [
    "NEXT_PUBLIC_SITE_URL",
    "NEXT_PUBLIC_CALENDLY_URL",
    "NEXT_PUBLIC_BUSINESS_EMAIL",
    "NEXT_PUBLIC_BUSINESS_PHONE",
    "NEXT_PUBLIC_BUSINESS_ADDRESS",
    "CA_ENTITY_LICENSE",
    "OR_ENTITY_LICENSE",
    "TWILIO_ACCOUNT_SID",
    "TWILIO_AUTH_TOKEN",
    "TWILIO_FROM_NUMBER",
    "TWILIO_TO_NUMBER",
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
  ];
  const approvals = [
    "CA_AUTHORITY_APPROVED",
    "CA_APPOINTMENT_APPROVED",
    "WA_AUTHORITY_APPROVED",
    "WA_APPOINTMENT_APPROVED",
    "OR_AUTHORITY_APPROVED",
    "OR_APPOINTMENT_APPROVED",
    "COPY_COMPLIANCE_APPROVED",
    "PRIVACY_RETENTION_APPROVED",
    "REFERRAL_PROGRAM_APPROVED",
  ];

  const errors = required.filter((key) => !env[key]).map((key) => `Missing ${key}`);
  errors.push(...approvals.filter((key) => env[key] !== "true").map((key) => `${key} must be true`));
  if (env.LEAD_INTAKE_ENABLED !== "true") errors.push("LEAD_INTAKE_ENABLED must be true");
  if (env.NEXT_PUBLIC_SITE_INDEXABLE !== "true") errors.push("NEXT_PUBLIC_SITE_INDEXABLE must be true");
  return errors;
}

export function assertProductionReady(env: Env = process.env): void {
  const errors = getProductionReadinessErrors(env);
  if (errors.length) {
    throw new Error(`Lead intake cannot be enabled:\n- ${errors.join("\n- ")}`);
  }
}

export const siteConfig = {
  leadIntakeEnabled: process.env.NEXT_PUBLIC_LEAD_INTAKE_ENABLED === "true",
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL,
  publicEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL,
  publicPhone: process.env.NEXT_PUBLIC_BUSINESS_PHONE,
  publicAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS,
};
