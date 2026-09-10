import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import GuidePage, { metadata } from "@/app/jv-foundation/guide/page";
import CategoryPage from "@/app/jv-foundation/page";
import sitemap from "@/app/sitemap";
import { GuideSearch } from "@/components/GuideSearch";
import { guide, guideChapters, GUIDE_PATH, GUIDE_PDF, searchChapters } from "@/lib/jv-foundation";

afterEach(cleanup);

describe("JV Foundation publication", () => {
  it("has valid, unique chapter anchors and legal references", () => {
    expect(guide.sections).toHaveLength(14);
    expect(guide.sources).toHaveLength(38);
    expect(new Set(guide.sections.map((chapter) => chapter.id)).size).toBe(14);
    expect(new Set(guide.sources.map((source) => source.id)).size).toBe(38);
    for (const section of guide.sections) {
      for (const block of section.blocks) {
        for (const reference of block.refs ?? []) expect(guide.sources.some((source) => source.id === reference)).toBe(true);
      }
    }
    for (const source of guide.sources) expect(new URL(source.url).protocol).toBe("https:");
    expect(JSON.stringify(guide)).not.toMatch(/[—\p{Extended_Pictographic}]/u);
    expect(JSON.stringify(guide)).not.toMatch(/Evan Cheng|Adeniyi Abiodun|Dentons|ETZ|drive\.google\.com|confidential trade secret/i);
  });

  it("searches full chapter text, without hiding the server-rendered article", () => {
    expect(searchChapters(guideChapters, "  COLLATERAL   ").length).toBeGreaterThan(2);
    expect(searchChapters(guideChapters, "xyznotfound")).toHaveLength(0);
    render(<GuideSearch chapters={guideChapters} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "xyznotfound" } });
    expect(screen.getByRole("status")).toHaveTextContent("0 matching chapters");
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByRole("status")).toHaveTextContent("14 chapters");
    const html = renderToStaticMarkup(<GuidePage />);
    for (const chapter of guide.sections) expect(html).toContain(`id="${chapter.id}"`);
    for (const source of guide.sources) expect(html).toContain(`id="source-${source.id}"`);
    expect(html).toContain("section 170(f)(10)");
    expect(html).toContain("application/ld+json");
    expect(html).toContain(GUIDE_PDF);
  });

  it("publishes canonical, discoverable routes and explains the category", () => {
    expect(metadata.alternates?.canonical).toBe(GUIDE_PATH);
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(paths).toEqual(expect.arrayContaining(["/jv-foundation", GUIDE_PATH]));
    render(<CategoryPage />);
    expect(screen.getByText(/not a separate legal entity type/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read the guide" })).toHaveAttribute("href", GUIDE_PATH);
  });
});
