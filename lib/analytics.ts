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
  window.gtag ??= (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };

  if (window.shorelineGoogleAnalyticsInitialized) return;

  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ANALYTICS_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  window.shorelineGoogleAnalyticsInitialized = true;
}

export function trackPageView(path: string): void {
  if (typeof window === "undefined") return;
  initializeGoogleAnalytics();
  window.gtag?.("event", "page_view", {
    page_path: path,
    page_title: document.title,
  });
}

export function trackLeadSubmission(route: "direct" | "referral-opt-in"): void {
  if (typeof window === "undefined") return;
  initializeGoogleAnalytics();
  window.gtag?.("event", "generate_lead", {
    form_name: "sba-life-insurance-lead",
    lead_route: route,
  });
}
