import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QualificationForm } from "@/components/QualificationForm";

const push = vi.fn();
const analytics = vi.hoisted(() => ({ trackLeadSubmission: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/analytics", () => analytics);

async function reachStateStep() {
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "$500,000–$1 million" }));
  await user.click(screen.getByRole("button", { name: "Continue" }));
  fireEvent.change(screen.getByLabelText("Expected closing date"), { target: { value: "2099-09-15" } });
  await user.click(screen.getByRole("button", { name: "Continue" }));
  return user;
}

describe("qualification form", () => {
  beforeEach(() => {
    push.mockReset();
    analytics.trackLeadSubmission.mockReset();
  });

  afterEach(() => vi.unstubAllGlobals());

  it("shows the direct contact path but keeps preview submission disabled", async () => {
    render(<QualificationForm leadIntakeEnabled={false} siteIsLive={false} configuredStates={["WA"]} referralIntakeEnabled={false} />);
    const user = await reachStateStep();
    await user.selectOptions(screen.getByLabelText("State of residence"), "WA");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submissions disabled in preview" })).toBeDisabled();
  });

  it("never requests contact details outside Washington when referral intake is disabled", async () => {
    render(<QualificationForm leadIntakeEnabled={false} siteIsLive={false} configuredStates={["WA"]} referralIntakeEnabled={false} />);
    const user = await reachStateStep();
    await user.selectOptions(screen.getByLabelText("State of residence"), "NY");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.queryByLabelText("Full name")).not.toBeInTheDocument();
    expect(screen.queryByRole("checkbox", { name: /expressly consent/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Finish without sharing" })).toHaveAttribute("href", "/thank-you/unavailable");
  });

  it("can reveal the dormant referral path only behind its separate flag", async () => {
    render(<QualificationForm leadIntakeEnabled={false} siteIsLive={false} configuredStates={["WA"]} referralIntakeEnabled />);
    const user = await reachStateStep();
    await user.selectOptions(screen.getByLabelText("State of residence"), "NY");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    await user.click(screen.getByRole("checkbox", { name: /expressly consent/i }));
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
  });

  it("does not request contact details when the public Washington intake is paused", async () => {
    render(<QualificationForm leadIntakeEnabled={false} siteIsLive configuredStates={["WA"]} referralIntakeEnabled={false} />);
    const user = await reachStateStep();
    await user.selectOptions(screen.getByLabelText("State of residence"), "WA");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.queryByLabelText("Full name")).not.toBeInTheDocument();
    expect(screen.getByText(/secure online inquiry form is temporarily paused/i)).toBeInTheDocument();
  });

  it("records a lead event only after a successful direct submission", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    render(<QualificationForm leadIntakeEnabled siteIsLive configuredStates={["WA"]} referralIntakeEnabled={false} />);
    const user = await reachStateStep();
    await user.selectOptions(screen.getByLabelText("State of residence"), "WA");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    await user.type(screen.getByLabelText("Full name"), "Synthetic Test");
    await user.type(screen.getByLabelText("Email"), "synthetic@example.com");
    await user.type(screen.getByLabelText("Phone"), "2065550100");
    await user.click(screen.getByRole("checkbox", { name: /I agree that Shoreline may contact me/i }));
    await user.click(screen.getByRole("checkbox", { name: /I acknowledge the privacy notice/i }));
    await user.click(screen.getByRole("button", { name: "Submit inquiry" }));

    await waitFor(() => expect(analytics.trackLeadSubmission).toHaveBeenCalledWith("direct"));
    expect(fetchMock).toHaveBeenCalledWith("/__forms.html", expect.objectContaining({
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    }));
    expect(screen.getByRole("form", { name: "How should we contact you?" })).toHaveAttribute("action", "/__forms.html");
    expect(push).toHaveBeenCalledWith("/thank-you/qualified");
  });
});
