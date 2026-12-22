"use client";

import { usePathname } from "next/navigation";
import { NavItem } from "@/components/layout/sidebar/NavItem";
import { NAV_ENTRIES } from "@/content/site";

export const SiteNav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="shrink-0">
      <ul className="flex flex-col gap-0.5">
        {NAV_ENTRIES.map((entry) => (
          <li key={entry.label}>
            <NavItem entry={entry} isActive={entry.href === pathname} />
          </li>
        ))}
      </ul>
    </nav>
  );
};
