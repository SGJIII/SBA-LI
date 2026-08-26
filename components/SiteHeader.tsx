import Link from "next/link";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={compact ? "site-header compact" : "site-header"}>
      <Link className="brand" href="/" aria-label="Shoreline Brokerage Services home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>
          <strong>Shoreline</strong>
          <small>Brokerage Services</small>
        </span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/#process">Process</Link>
        <Link href="/sba-7a-life-insurance-requirements">SBA guide</Link>
        <Link className="nav-cta" href="/#qualification">Review the intake</Link>
      </nav>
    </header>
  );
}
