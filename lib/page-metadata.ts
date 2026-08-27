import type { Metadata } from "next";
import type { ContentFrontmatter } from "./types";
import { PRODUCER_NAME } from "./site-config";

export function metadataFor(frontmatter: ContentFrontmatter): Metadata {
  return {
    title: frontmatter.title,
    description: frontmatter.description,
    authors: [{ name: PRODUCER_NAME, url: "/about" }],
    creator: PRODUCER_NAME,
    publisher: "Shoreline Brokerage Services LLC",
    alternates: { canonical: frontmatter.canonical },
    openGraph: {
      type: "article",
      title: frontmatter.title,
      description: frontmatter.description,
      url: frontmatter.canonical,
      modifiedTime: frontmatter.lastReviewed,
    },
    twitter: { title: frontmatter.title, description: frontmatter.description },
  };
}
