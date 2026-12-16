"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { BrandMark } from "@/components/BrandMark";

const sections = [
  ["/premium-financing", "Premium financing"],
  ["/#expertise", "Life insurance"],
  ["/about", "About"],
  ["/resources", "Resources"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const links = sections.map(([href, label]) =>
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
  );
  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <header className="masthead">
      <div className="site-header wrap">
        <Link className="brand" href="/" aria-label="Shoreline Brokerage Services home">
          <BrandMark />
          <span><strong>Shoreline</strong><small>Brokerage Services</small></span>
        </Link>
        <nav className="wide-nav" aria-label="Primary navigation">{links}</nav>
        <Link className="nav-cta" href="/#contact">Contact</Link>
        <details className="mobile-nav" ref={menu}
          onKeyDown={event => {
            if (event.key === "Escape") {
              closeMenu();
              menu.current?.querySelector("summary")?.focus();
            }
          }}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
          }}>
          <summary>Menu<svg viewBox="0 0 20 14" width="18" height="14" aria-hidden="true">
            <path d="M0 3H20M0 11H20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg></summary>
          <nav aria-label="Mobile navigation" onClick={closeMenu}>{links}</nav>
        </details>
      </div>
    </header>
  );
}
