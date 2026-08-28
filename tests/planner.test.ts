import { describe, expect, it } from "vitest";
import { buildClosingPlan, isPlannerComplete, type PlannerAnswers } from "@/lib/planner";

const BASE_ANSWERS: PlannerAnswers = {
  lenderRequirement: "new-coverage",
  coverageAmount: "500k-1m",
  deadline: "31-60",
  policyStatus: "none",
  assignmentStatus: "not-started",
};

describe("SBA closing planner", () => {
  it("requires all five structured answers", () => {
    expect(isPlannerComplete({ ...BASE_ANSWERS, deadline: "" })).toBe(false);
    expect(isPlannerComplete(BASE_ANSWERS)).toBe(true);
  });

  it("prioritizes a tight deadline without promising an outcome", () => {
    const plan = buildClosingPlan({ ...BASE_ANSWERS, deadline: "under-14" });

    expect(plan.status).toBe("Immediate coordination");
    expect(plan.summary).toMatch(/no carrier decision.*can be guaranteed/i);
    expect(plan.checklist).toEqual(expect.arrayContaining([
      expect.stringMatching(/lender's written insurance condition/i),
      expect.stringMatching(/approved secure channel/i),
    ]));
  });

  it("gives existing-policy and submitted-assignment steps", () => {
    const plan = buildClosingPlan({
      ...BASE_ANSWERS,
      lenderRequirement: "existing-policy",
      policyStatus: "existing-unreviewed",
      assignmentStatus: "submitted",
    });

    expect(plan.checklist).toEqual(expect.arrayContaining([
      expect.stringMatching(/existing policy before changing/i),
      expect.stringMatching(/carrier's processing/i),
    ]));
  });

  it("directs an unclear request back to the lender", () => {
    const plan = buildClosingPlan({
      ...BASE_ANSWERS,
      lenderRequirement: "not-sure",
      coverageAmount: "not-stated",
      deadline: "unknown",
    });

    expect(plan.status).toBe("Clarify the deadline");
    expect(plan.checklist).toEqual(expect.arrayContaining([
      expect.stringMatching(/clarify the condition in writing/i),
      expect.stringMatching(/exact requested coverage amount/i),
    ]));
  });
});
