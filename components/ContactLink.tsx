"use client";

import type { ReactNode } from "react";
import { trackContactClick } from "@/lib/analytics";

export function ContactLink({ href, destination, enabled, className, children }: {
  href: string;
  destination: "calendar" | "email";
  enabled: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} onClick={() => {
      if (enabled) trackContactClick(destination);
    }}>
      {children}
    </a>
  );
}
