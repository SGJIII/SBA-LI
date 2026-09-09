export const GOOGLE_ANALYTICS_ID = "G-M0WKPZWB10";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    shorelineGoogleAnalyticsInitialized?: boolean;
  }
}

export function initializeGoogleAnalytics(): void {
  if (typeof window === "undefined") return;

  window.dataLayer ??= [];
  window.gtag ??= function gtag(): void {
    // Google's gtag command queue expects the function's Arguments object.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  if (window.shorelineGoogleAnalyticsInitialized) return;

  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ANALYTICS_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  window.shorelineGoogleAnalyticsInitialized = true;
}

export function trackLeadSubmission(route: "direct" | "referral-opt-in"): void {
  if (typeof window === "undefined") return;
  initializeGoogleAnalytics();
  window.gtag?.("event", "generate_lead", {
    form_name: "sba-life-insurance-lead",
    lead_route: route,
  });
}

export type PlannerEvent = "planner_start" | "planner_complete" | "checklist_download" | "inquiry_cta_click";

export function trackPlannerEvent(event: PlannerEvent): void {
  if (typeof window === "undefined") return;
  initializeGoogleAnalytics();
  window.gtag?.("event", event, { tool_name: "sba-life-insurance-closing-planner" });
}

export function trackContactClick(destination: "calendar" | "email"): void {
  if (typeof window === "undefined") return;
  initializeGoogleAnalytics();
  window.gtag?.("event", "contact_click", { contact_method: destination });
}
