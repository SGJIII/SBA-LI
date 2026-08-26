import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandMark } from "@/components/BrandMark";

describe("BrandMark", () => {
  it("renders the licensed three-line shoreline glyph as decorative artwork", () => {
    const { container } = render(<BrandMark />);
    const mark = container.querySelector(".brand-mark");

    expect(mark).toHaveAttribute("aria-hidden", "true");
    expect(mark?.querySelectorAll("path")).toHaveLength(3);
  });
});
