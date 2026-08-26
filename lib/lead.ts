import { z } from "zod";
import { getServerAcceptingStates, isAcceptingState } from "./site-config";
import type { LeadSubmission } from "./types";

export const US_STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"],
  ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"],
  ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"],
  ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"],
  ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"],
  ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
  ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"],
  ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"],
  ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"],
  ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"],
  ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"],
  ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"],
  ["WI", "Wisconsin"], ["WY", "Wyoming"],
] as const;

const stateCodes = US_STATES.map(([code]) => code) as [string, ...string[]];

const booleanValue = z.preprocess(
  (value) => value === true || value === "true" || value === "on" || value === "yes",
  z.boolean(),
);

const baseLeadSchema = z.object({
  submissionId: z.string().uuid(),
  loanAmountBand: z.enum(["under-500k", "500k-1m", "1m-5m"]),
  expectedClosingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid closing date"),
  state: z.enum(stateCodes),
  fullName: z.string().trim().min(2).max(100),
  businessName: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(7).max(30).regex(/^[+()\-\s.\d]+$/, "Enter a valid phone number"),
  contactConsent: booleanValue,
  privacyConsent: booleanValue,
  referralConsent: booleanValue.default(false),
  consentVersion: z.literal("2026-08-26"),
  sourcePath: z.string().trim().max(200).default("/"),
});

export function validateLeadSubmission(
  input: unknown,
  today = new Date(),
  env: Record<string, string | undefined> = process.env,
): { success: true; data: LeadSubmission } | { success: false; errors: string[] } {
  const parsed = baseLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`) };
  }

  const data = parsed.data;
  const todayIso = today.toISOString().slice(0, 10);
  const acceptingStates = getServerAcceptingStates(env);
  const direct = isAcceptingState(data.state, acceptingStates);
  const referralIntakeEnabled = env.REFERRAL_INTAKE_ENABLED === "true";
  const errors: string[] = [];
  if (data.expectedClosingDate < todayIso) errors.push("expectedClosingDate: Closing date cannot be in the past");
  if (!data.contactConsent) errors.push("contactConsent: Contact consent is required");
  if (!data.privacyConsent) errors.push("privacyConsent: Privacy acknowledgment is required");
  if (!direct && !referralIntakeEnabled) errors.push("state: Shoreline is not accepting inquiries in this state");
  if (!direct && referralIntakeEnabled && !data.referralConsent) errors.push("referralConsent: Referral consent is required outside accepting states");
  if (errors.length) return { success: false, errors };

  return {
    success: true,
    data: {
      ...data,
      businessName: data.businessName || undefined,
      contactConsent: true,
      privacyConsent: true,
      route: direct ? "direct" : "referral-opt-in",
    },
  };
}

export const LOAN_LABELS: Record<LeadSubmission["loanAmountBand"], string> = {
  "under-500k": "Under $500,000",
  "500k-1m": "$500,000–$1 million",
  "1m-5m": "$1 million–$5 million",
};
