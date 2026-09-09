import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import { ContactLink } from "@/components/ContactLink";

vi.mock("@/components/QualificationForm", () => ({
  QualificationForm: () => <div id="qualification">Existing SBA inquiry</div>,
}));

afterEach(() => {
  cleanup();
  delete window.gtag;
});

describe("Founder positioning", () => {
  it("leads with broader planning and preserves the SBA inquiry target", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Life.Liquidity.Legacy.");
    expect(screen.getByRole("heading", { level: 1 })).not.toHaveTextContent(/insurance/i);
    expect(screen.getByRole("heading", { name: "Large-case life insurance" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Charitable joint ventures" })).toBeInTheDocument();
    expect(document.getElementById("qualification")).toHaveTextContent("Existing SBA inquiry");
    expect(document.getElementById("contact")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Build a closing checklist" })).toHaveAttribute("href", "/sba-life-insurance-closing-planner");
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
