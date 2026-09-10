import manuscript from "@/lib/jv-foundation-guide.json";

export type GuideBlock =
  | { type: "paragraph"; text: string; refs?: number[] }
  | { type: "heading"; text: string; refs?: number[] }
  | { type: "list"; items: string[]; refs?: number[] }
  | { type: "table"; headers: string[]; rows: string[][]; refs?: number[] };

export type GuideSection = { id: string; title: string; blocks: GuideBlock[] };
export type SearchChapter = { id: string; title: string; text: string };

export const guide = manuscript as Omit<typeof manuscript, "sections"> & { sections: GuideSection[] };
export const GUIDE_PATH = "/jv-foundation/guide";
export const GUIDE_PDF = "/downloads/jv-foundation-guide.pdf";

export const guideChapters: SearchChapter[] = guide.sections.map((section) => ({
  id: section.id,
  title: section.title,
  text: section.blocks.map((block) => {
    if (block.type === "list") return block.items.join(" ");
    if (block.type === "table") return [...block.headers, ...block.rows.flat()].join(" ");
    return block.text;
  }).join(" "),
}));

export function searchChapters(chapters: SearchChapter[], query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return chapters.filter((chapter) => terms.every((term) => `${chapter.title} ${chapter.text}`.toLowerCase().includes(term)));
}
