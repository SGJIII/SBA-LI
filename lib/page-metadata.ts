import type { Metadata } from "next";
import type { ContentFrontmatter } from "./types";

export function metadataFor(frontmatter: ContentFrontmatter): Metadata {
  return {
    title: frontmatter.title,
    description: frontmatter.description,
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
