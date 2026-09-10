"use client";

import { useState } from "react";
import { searchChapters, type SearchChapter } from "@/lib/jv-foundation";

export function GuideSearch({ chapters }: { chapters: SearchChapter[] }) {
  const [query, setQuery] = useState("");
  const results = searchChapters(chapters, query);
  const searching = query.trim().length > 0;

  return (
    <nav className="guide-search" aria-label="Guide contents and search">
      <label htmlFor="guide-search">Search this guide</label>
      <input id="guide-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try donor loans or insurance" />
      <p role="status">{searching ? `${results.length} matching chapters` : "Contents: 14 chapters"}</p>
      {searching && <button type="button" onClick={() => setQuery("")}>Clear search</button>}
      <ul>{results.map((chapter) => <li key={chapter.id}><a href={`#${chapter.id}`}>{chapter.title}</a></li>)}</ul>
      {results.length === 0 && <p>No matching chapters. Try fewer words, or a related term such as charity, lending or governance.</p>}
      <a href="#sources">Sources and legal authorities</a>
    </nav>
  );
}
