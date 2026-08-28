export const PLANNER_OPTIONS = {
  lenderRequirement: [
    ["new-coverage", "The lender asked for a new policy"],
    ["existing-policy", "I want to use an existing policy"],
    ["not-sure", "The written condition is unclear"],
  ],
  coverageAmount: [
    ["under-500k", "Under $500,000"],
    ["500k-1m", "$500,000–$1 million"],
    ["1m-5m", "$1 million–$5 million"],
    ["not-stated", "The lender has not stated an amount"],
  ],
  deadline: [
    ["under-14", "Less than 14 days"],
    ["14-30", "14–30 days"],
    ["31-60", "31–60 days"],
    ["over-60", "More than 60 days"],
    ["unknown", "The closing date is uncertain"],
  ],
  policyStatus: [
    ["none", "No existing policy"],
    ["existing-unreviewed", "I have a policy, but the lender has not reviewed it"],
    ["existing-lender-reviewed", "The lender has reviewed an existing policy"],
    ["unknown", "I am not sure what coverage exists"],
  ],
  assignmentStatus: [
    ["not-started", "Not started"],
    ["instructions-received", "Lender instructions received"],
    ["submitted", "Assignment submitted to the carrier"],
    ["acknowledged", "Carrier acknowledgment received"],
  ],
} as const;

export type PlannerAnswers = {
  [K in keyof typeof PLANNER_OPTIONS]: (typeof PLANNER_OPTIONS)[K][number][0];
};

export type PlannerState = { [K in keyof PlannerAnswers]: PlannerAnswers[K] | "" };

export type ClosingPlan = {
  status: string;
  headline: string;
  summary: string;
  checklist: string[];
  caution: string;
};

export const EMPTY_PLANNER_STATE: PlannerState = {
  lenderRequirement: "",
  coverageAmount: "",
  deadline: "",
  policyStatus: "",
  assignmentStatus: "",
};

export function isPlannerComplete(state: PlannerState): state is PlannerAnswers {
  return Object.values(state).every(Boolean);
}

export function plannerLabel<K extends keyof PlannerAnswers>(key: K, value: PlannerAnswers[K]): string {
  return PLANNER_OPTIONS[key].find(([optionValue]) => optionValue === value)?.[1] ?? value;
}

export function buildClosingPlan(answers: PlannerAnswers): ClosingPlan {
  const checklist = [
    "Keep the lender's written insurance condition with the loan closing file.",
    "Confirm whose life must be insured, the required amount, duration, and assignment instructions.",
  ];

  if (answers.lenderRequirement === "not-sure") {
    checklist.push("Ask the lender to clarify the condition in writing before selecting or replacing coverage.");
  } else if (answers.lenderRequirement === "existing-policy") {
    checklist.push("Provide the lender with non-sensitive policy details and ask whether the existing coverage may be considered.");
  } else {
    checklist.push("Review available underwriting paths with a Washington-licensed producer; the carrier controls eligibility and timing.");
  }

  if (answers.coverageAmount === "not-stated") {
    checklist.push("Obtain the lender's exact requested coverage amount before an application is prepared.");
  } else {
    checklist.push(`Confirm that the lender's written amount matches the selected planning range: ${plannerLabel("coverageAmount", answers.coverageAmount)}.`);
  }

  if (answers.policyStatus === "none") {
    checklist.push("If new coverage is required, confirm the proposed insured, policy duration, and acceptable evidence with the lender.");
  } else if (answers.policyStatus === "existing-unreviewed") {
    checklist.push("Ask the lender to review the existing policy before changing, replacing, or canceling any coverage.");
  } else if (answers.policyStatus === "existing-lender-reviewed") {
    checklist.push("Confirm whether the carrier can record the lender's required collateral assignment on the existing policy.");
  } else {
    checklist.push("Locate current policy statements or contact the servicing carrier before assuming that no usable coverage exists.");
  }

  if (answers.assignmentStatus === "not-started") {
    checklist.push("Request the lender's assignee name, address, loan reference, and required assignment evidence.");
  } else if (answers.assignmentStatus === "instructions-received") {
    checklist.push("Confirm whether the carrier uses its own assignment form or will accept the lender's form.");
  } else if (answers.assignmentStatus === "submitted") {
    checklist.push("Track the carrier's processing and obtain a written acknowledgment for the lender.");
  } else {
    checklist.push("Deliver the carrier acknowledgment to the lender and confirm that it satisfies the closing condition.");
  }

  checklist.push("Use an approved secure channel for any medical, financial, identity, tax, or policy documents—not this website.");

  if (answers.deadline === "under-14") {
    return {
      status: "Immediate coordination",
      headline: "Your timeline is tight.",
      summary: "Contact the lender and a licensed producer promptly. Accelerated underwriting may be available, but no carrier decision, assignment acknowledgment, or closing date can be guaranteed.",
      checklist,
      caution: "Do not describe the case as complete until the lender accepts the carrier's evidence in writing.",
    };
  }

  if (answers.deadline === "14-30") {
    return {
      status: "Priority planning",
      headline: "Sequence the underwriting and assignment work now.",
      summary: "There may be time to coordinate the coverage and assignment steps, but carrier review and lender acceptance remain outside the producer's control.",
      checklist,
      caution: "Avoid replacing or canceling existing coverage until the lender and carrier paths are confirmed.",
    };
  }

  if (answers.deadline === "unknown") {
    return {
      status: "Clarify the deadline",
      headline: "Start by confirming the lender's date.",
      summary: "A written closing target determines how the underwriting and assignment work should be sequenced. Obtain it before relying on a particular path.",
      checklist,
      caution: "A planning checklist is not a carrier approval, binder, policy, or lender acceptance.",
    };
  }

  return {
    status: answers.deadline === "31-60" ? "Structured follow-through" : "Early planning",
    headline: "Use the available time to remove uncertainty.",
    summary: "Confirm the lender's written condition first, then coordinate coverage review, carrier processing, assignment, and lender evidence in that order.",
    checklist,
    caution: "Coverage availability, underwriting, processing time, and collateral-assignment acceptance vary by carrier and lender.",
  };
}
