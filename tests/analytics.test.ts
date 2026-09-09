import { beforeEach, describe, expect, it } from "vitest";
import {
  GOOGLE_ANALYTICS_ID,
  initializeGoogleAnalytics,
  trackLeadSubmission,
  trackContactClick,
  trackPlannerEvent,
} from "@/lib/analytics";

function commands() {
  return (window.dataLayer ?? []).map((command) => Array.from(command as ArrayLike<unknown>));
}

describe("Google Analytics", () => {
  beforeEach(() => {
    delete window.dataLayer;
    delete window.gtag;
    delete window.shorelineGoogleAnalyticsInitialized;
    document.title = "Test page";
  });

  it("initializes once with Google's standard queue and advertising signals disabled", () => {
    initializeGoogleAnalytics();
    initializeGoogleAnalytics();

    expect(commands()).toHaveLength(2);
    expect(commands()[0]).toEqual(["js", expect.any(Date)]);
    expect(commands()[1]).toEqual([
      "config",
      GOOGLE_ANALYTICS_ID,
      {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      },
    ]);
  });

  it("records a PII-free successful lead event", () => {
    trackLeadSubmission("direct");

    expect(commands()[2]).toEqual([
      "event",
      "generate_lead",
      { form_name: "sba-life-insurance-lead", lead_route: "direct" },
    ]);
    expect(JSON.stringify(commands()[2])).not.toMatch(/email|phone|fullName|businessName/i);
  });

  it("records contact intent separately from a completed lead", () => {
    trackContactClick("calendar");
    expect(commands()[2]).toEqual([
      "event",
      "contact_click",
      { contact_method: "calendar" },
    ]);
    expect(JSON.stringify(commands())).not.toContain("generate_lead");
  });

  it("records planner engagement without answer values", () => {
    trackPlannerEvent("planner_complete");

    expect(commands()[2]).toEqual([
      "event",
      "planner_complete",
      { tool_name: "sba-life-insurance-closing-planner" },
    ]);
    expect(JSON.stringify(commands()[2])).not.toMatch(/coverage|deadline|policy|assignment/i);
  });
});
