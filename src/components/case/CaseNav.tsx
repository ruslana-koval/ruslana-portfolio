"use client";

import { ACTIVE_LENS, IDLE_ROW } from "@/components/ui/active-lens";
import type { CaseStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useActiveSection } from "@/lib/use-active-section";

type CaseNavProps = {
  items: CaseStudy["nav"];
};

/** Section links. The active one follows the scroll. */
export const CaseNav = ({ items }: CaseNavProps) => {
  const activeId = useActiveSection(items.map(({ id }) => id));

  return (
    <nav
      aria-label="Case sections"
      className="rounded-pill bg-glass-track p-0.75 shadow-glass-track"
    >
      <ul className="flex gap-0.5">
        {items.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id} className="max-md:flex-1">
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={classNames(
                  "flex h-11 items-center justify-center rounded-pill px-2 text-body transition duration-select ease-out sm:px-3.75 lg:h-9",
                  isActive
                    ? classNames(ACTIVE_LENS, "font-semibold")
                    : classNames(IDLE_ROW, "font-medium"),
                )}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
