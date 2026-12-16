import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import PremiumFinancingPage from "@/app/premium-financing/page";
import { ContactLink } from "@/components/ContactLink";

vi.mock("@/components/QualificationForm", () => ({
  QualificationForm: () => <div id="qualification">Existing SBA inquiry</div>,
}));

afterEach(() => {
  cleanup();
  delete window.gtag;
});

describe("Insurance services", () => {
  it("explains the collateral option, its risks and the separate borrower inquiry", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Life insurance for collectors.");
    expect(screen.getByRole("link", { name: "Explore premium financing" })).toHaveAttribute("href", "/premium-financing");
    expect(document.body).toHaveTextContent(/letter of credit/);
    expect(document.body).toHaveTextContent(/could lose pledged pieces/);
    expect(document.body).not.toHaveTextContent(/joint ventures|approval guaranteed|Swiss-bank|philanthrop/i);
    expect(document.getElementById("qualification")).toHaveTextContent("Existing SBA inquiry");
    expect(document.getElementById("contact")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Build a closing checklist" })).toHaveAttribute("href", "/sba-life-insurance-closing-planner");
  });

  it("distinguishes the credit support from the premium loan and avoids a credit offer", () => {
    render(<PremiumFinancingPage />);
    expect(document.body).toHaveTextContent("The premium loan pays the insurer");
    expect(document.body).toHaveTextContent("separate obligation to reimburse the bank");
    expect(document.body).toHaveTextContent("A default could force their sale");
    expect(document.body).toHaveTextContent("No bank or insurer has committed");
    expect(document.querySelector("form")).toBeNull();
  });

  it("uses plain-text calls to action without decorative symbols", () => {
    render(<Home />);
    for (const link of screen.getAllByRole("link")) {
      expect(link).not.toHaveTextContent(/[↗→\p{Extended_Pictographic}]/u);
    }
  });

  it("does not track contact clicks in previews", () => {
    window.gtag = vi.fn();
    render(<ContactLink href="#contact" destination="calendar" enabled={false}>Introduction</ContactLink>);
    fireEvent.click(screen.getByRole("link"));
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("tracks a fixed contact method without claiming a booked meeting", () => {
    window.gtag = vi.fn();
    render(<ContactLink href="#contact" destination="calendar" enabled>Introduction</ContactLink>);
    fireEvent.click(screen.getByRole("link"));
    expect(window.gtag).toHaveBeenCalledWith("event", "contact_click", { contact_method: "calendar" });
    expect(window.gtag).not.toHaveBeenCalledWith("event", "generate_lead", expect.anything());
  });
});
