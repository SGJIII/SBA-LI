import type { ComplianceProfile, LicensedState } from "./types";

export const LEGAL_ENTITY = "Shoreline Brokerage Services LLC";
export const PRODUCER_NAME = "Samuel G. Johnson";
export const REVIEWED_AT = "2026-08-26";
export const PRODUCTION_SITE_URL = "https://shorelinebrokerageservices.com";
export const LICENSED_STATES = ["CA", "WA", "OR"] as const;
type Env = Record<string, string | undefined>;

function parseLicensedStates(value?: string): LicensedState[] {
  if (!value) return [];
  const requested = new Set(value.split(",").map((state) => state.trim().toUpperCase()));
  return LICENSED_STATES.filter((state) => requested.has(state));
}

export function getPublicAcceptingStates(env: Env = process.env): LicensedState[] {
  if (env.NEXT_PUBLIC_LEAD_INTAKE_ENABLED !== "true") return [];
  return getPublicConfiguredStates(env);
}

export function getPublicConfiguredStates(env: Env = process.env): LicensedState[] {
  const configured = parseLicensedStates(env.NEXT_PUBLIC_ACCEPTING_STATES);
  return configured.length ? configured : ["WA"];
}

export function getServerAcceptingStates(env: Env = process.env): LicensedState[] {
  if (env.LEAD_INTAKE_ENABLED !== "true") return [];
  return parseLicensedStates(env.ACCEPTING_STATES);
}

export function isAcceptingState(
  state: string,
  acceptingStates: readonly string[] = getServerAcceptingStates(),
): state is LicensedState {
  return acceptingStates.includes(state);
}

export function getSiteUrl(env: Env = process.env): URL {
  if (env.CONTEXT === "production") return new URL(PRODUCTION_SITE_URL);
  const value = env.NEXT_PUBLIC_SITE_URL || env.URL || "https://sba-li.netlify.app";
  try {
    return new URL(value);
  } catch {
    return new URL("https://sba-li.netlify.app");
  }
}

export function isSiteIndexable(env: Env = process.env): boolean {
  return env.CONTEXT === "production" || env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
}

export function getComplianceProfiles(env: Env = process.env): ComplianceProfile[] {
  const acceptingStates = getPublicAcceptingStates(env);
  const address = env.NEXT_PUBLIC_BUSINESS_ADDRESS;

  return [
    {
      state: "CA",
      stateName: "California",
      availability: acceptingStates.includes("CA") ? "accepting" : "unavailable",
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
      availability: acceptingStates.includes("WA") ? "accepting" : "preview",
      legalEntity: LEGAL_ENTITY,
      entityLicense: "1373256",
      individualProducer: PRODUCER_NAME,
      individualLicense: "1363896",
      domicile: "Washington",
      principalPlaceOfBusiness: address,
      authorityApproved: true,
      appointmentApproved: env.WA_APPOINTMENT_APPROVED === "true",
      reviewedAt: REVIEWED_AT,
      disclosure: "Active Washington insurance producer licenses: Shoreline Brokerage Services LLC, entity license 1373256; Samuel G. Johnson, individual license 1363896. Carrier and product access are confirmed case by case.",
    },
    {
      state: "OR",
      stateName: "Oregon",
      availability: acceptingStates.includes("OR") ? "accepting" : "unavailable",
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

  const publicStates = parseLicensedStates(env.NEXT_PUBLIC_ACCEPTING_STATES);
  const serverStates = parseLicensedStates(env.ACCEPTING_STATES);
  const required = [
    "NEXT_PUBLIC_SITE_URL",
    "NEXT_PUBLIC_ACCEPTING_STATES",
    "NEXT_PUBLIC_CALENDLY_URL",
    "NEXT_PUBLIC_BUSINESS_EMAIL",
    "NEXT_PUBLIC_BUSINESS_PHONE",
    "NEXT_PUBLIC_BUSINESS_ADDRESS",
    "ACCEPTING_STATES",
    "TWILIO_ACCOUNT_SID",
    "TWILIO_AUTH_TOKEN",
    "TWILIO_FROM_NUMBER",
    "TWILIO_TO_NUMBER",
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
  ];
  const approvals = [
    "COPY_COMPLIANCE_APPROVED",
    "PRIVACY_RETENTION_APPROVED",
  ];

  const errors = required.filter((key) => !env[key]).map((key) => `Missing ${key}`);
  errors.push(...approvals.filter((key) => env[key] !== "true").map((key) => `${key} must be true`));
  if (!publicStates.length) errors.push("NEXT_PUBLIC_ACCEPTING_STATES must include at least one supported state");
  if (publicStates.join(",") !== serverStates.join(",")) {
    errors.push("NEXT_PUBLIC_ACCEPTING_STATES and ACCEPTING_STATES must match");
  }
  for (const state of publicStates) {
    if ((state === "CA" || state === "OR") && !env[`${state}_ENTITY_LICENSE`]) {
      errors.push(`Missing ${state}_ENTITY_LICENSE`);
    }
    if (env[`${state}_AUTHORITY_APPROVED`] !== "true") errors.push(`${state}_AUTHORITY_APPROVED must be true`);
    if (env[`${state}_APPOINTMENT_APPROVED`] !== "true") errors.push(`${state}_APPOINTMENT_APPROVED must be true`);
  }
  const publicReferral = env.NEXT_PUBLIC_REFERRAL_INTAKE_ENABLED === "true";
  const serverReferral = env.REFERRAL_INTAKE_ENABLED === "true";
  if (publicReferral !== serverReferral) errors.push("Public and server referral intake flags must match");
  if (publicReferral && env.REFERRAL_PROGRAM_APPROVED !== "true") errors.push("REFERRAL_PROGRAM_APPROVED must be true");
  if (env.LEAD_INTAKE_ENABLED !== "true") errors.push("LEAD_INTAKE_ENABLED must be true");
  if (!isSiteIndexable(env)) errors.push("The production site must be indexable");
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
  acceptingStates: getPublicAcceptingStates(),
  configuredStates: getPublicConfiguredStates(),
  referralIntakeEnabled: process.env.NEXT_PUBLIC_REFERRAL_INTAKE_ENABLED === "true",
  indexable: isSiteIndexable(),
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL,
  publicEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL,
  publicPhone: process.env.NEXT_PUBLIC_BUSINESS_PHONE,
  publicAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS,
};
