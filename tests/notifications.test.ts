import { describe, expect, it } from "vitest";
import { getAcknowledgmentIdempotencyKey } from "@/lib/notifications";

describe("notification idempotency", () => {
  it("derives a stable Resend key from the unique form submission ID", () => {
    const id = "02066d89-fee9-4461-91e4-50fdf323e20e";
    expect(getAcknowledgmentIdempotencyKey(id)).toBe(`sba-life-lead-${id}`);
    expect(getAcknowledgmentIdempotencyKey(id)).toBe(getAcknowledgmentIdempotencyKey(id));
  });
});
