import { describe, expect, it } from "vitest";
import { getAcknowledgmentIdempotencyKey, getConfiguredNotificationChannels } from "@/lib/notifications";

describe("notification idempotency", () => {
  it("derives a stable Resend key from the unique form submission ID", () => {
    const id = "02066d89-fee9-4461-91e4-50fdf323e20e";
    expect(getAcknowledgmentIdempotencyKey(id)).toBe(`sba-life-lead-${id}`);
    expect(getAcknowledgmentIdempotencyKey(id)).toBe(getAcknowledgmentIdempotencyKey(id));
  });

  it("keeps Twilio and Resend optional until each complete credential set is configured", () => {
    expect(getConfiguredNotificationChannels({})).toEqual([]);
    expect(getConfiguredNotificationChannels({ RESEND_API_KEY: "key" })).toEqual([]);
    expect(getConfiguredNotificationChannels({ RESEND_API_KEY: "key", RESEND_FROM_EMAIL: "hello@example.com" })).toEqual(["email"]);
    expect(getConfiguredNotificationChannels({
      TWILIO_ACCOUNT_SID: "sid",
      TWILIO_AUTH_TOKEN: "token",
      TWILIO_FROM_NUMBER: "+15555550100",
      TWILIO_TO_NUMBER: "+15555550101",
    })).toEqual(["sms"]);
  });
});
