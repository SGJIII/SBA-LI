import Link from "next/link";
import type { ReactNode } from "react";

export function ReadingLink({href, children}: {href: string; children: ReactNode}) {
  return (
    <Link className="reading-link" href={href}>
      <span>{children}</span>
      <svg width="33" height="12" viewBox="0 0 33 12" aria-hidden="true">
        <path d="M0 6H31M25 1L31 6L25 11" stroke="currentColor" strokeWidth="1.3" fill="none" />
      </svg>
    </Link>
  );
}
