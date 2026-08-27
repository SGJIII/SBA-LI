import { beforeEach, describe, expect, it } from "vitest";
import {
  GOOGLE_ANALYTICS_ID,
  initializeGoogleAnalytics,
  trackLeadSubmission,
  trackPageView,
} from "@/lib/analytics";

describe("Google Analytics", () => {
  beforeEach(() => {
    delete window.dataLayer;
    delete window.gtag;
    delete window.shorelineGoogleAnalyticsInitialized;
    document.title = "Test page";
  });

  it("initializes once with automatic page views and advertising signals disabled", () => {
    initializeGoogleAnalytics();
    initializeGoogleAnalytics();

    expect(window.dataLayer).toHaveLength(2);
    expect(window.dataLayer?.[0]).toEqual(["js", expect.any(Date)]);
    expect(window.dataLayer?.[1]).toEqual([
      "config",
      GOOGLE_ANALYTICS_ID,
      {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      },
    ]);
  });

  it("records page views and PII-free successful lead events", () => {
    trackPageView("/resources");
    trackLeadSubmission("direct");

    expect(window.dataLayer?.[2]).toEqual([
      "event",
      "page_view",
      { page_path: "/resources", page_title: "Test page" },
    ]);
    expect(window.dataLayer?.[3]).toEqual([
      "event",
      "generate_lead",
      { form_name: "sba-life-insurance-lead", lead_route: "direct" },
    ]);
    expect(JSON.stringify(window.dataLayer?.[3])).not.toMatch(/email|phone|fullName|businessName/i);
  });
});
