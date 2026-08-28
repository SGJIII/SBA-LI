import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={compact ? "site-header compact" : "site-header"}>
      <Link className="brand" href="/" aria-label="Shoreline Brokerage Services home">
        <BrandMark />
        <span>
          <strong>Shoreline</strong>
          <small>Brokerage Services</small>
        </span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/sba-life-insurance-closing-planner">Planner</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/about">About</Link>
        <Link className="nav-cta" href="/#qualification">Check availability</Link>
      </nav>
    </header>
  );
}
