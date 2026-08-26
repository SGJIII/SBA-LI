export type StateAvailability = "preview" | "unavailable" | "accepting";

export type LicensedState = "CA" | "WA" | "OR";

export interface ComplianceProfile {
  state: LicensedState;
  stateName: string;
  availability: StateAvailability;
  legalEntity: string;
  entityLicense?: string;
  individualProducer: string;
  individualLicense: string;
  domicile: string;
  principalPlaceOfBusiness?: string;
  authorityApproved: boolean;
  appointmentApproved: boolean;
  reviewedAt: string;
  disclosure: string;
}

export interface ContentFrontmatter {
  title: string;
  description: string;
  canonical: `/${string}`;
  state?: LicensedState;
  lastReviewed: string;
  sopVersion: "SOP 50 10 8";
  sources: ReadonlyArray<{ label: string; url: string }>;
}

export type LoanAmountBand = "under-500k" | "500k-1m" | "1m-5m";
export type LeadRoute = "direct" | "referral-opt-in";

export interface LeadSubmission {
  submissionId: string;
  loanAmountBand: LoanAmountBand;
  expectedClosingDate: string;
  state: string;
  fullName: string;
  businessName?: string;
  email: string;
  phone: string;
  contactConsent: true;
  privacyConsent: true;
  referralConsent: boolean;
  consentVersion: "2026-08-26";
  sourcePath: string;
  route: LeadRoute;
}
