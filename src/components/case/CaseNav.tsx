"use client";

import { IDLE_ROW } from "@/components/ui/active-lens";
import { SlidingLens } from "@/components/ui/SlidingLens";
import { SteadyLabel } from "@/components/ui/SteadyLabel";
import type { CaseStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useActiveSection } from "@/lib/use-active-section";
import { useSlidingLens } from "@/lib/use-sliding-lens";

type CaseNavProps = {
  items: CaseStudy["nav"];
};

/** Section links. The active one follows the scroll. */
export const CaseNav = ({ items }: CaseNavProps) => {
  const activeId = useActiveSection(items.map(({ id }) => id));
  const listRef = useSlidingLens<HTMLUListElement>(activeId);

  return (
    <nav
      aria-label="Case sections"
      className="isolate rounded-pill bg-glass-track p-0.75 shadow-glass-track"
    >
      <ul ref={listRef} className="flex gap-0.5">
        {items.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id} className="relative max-md:flex-auto">
              <SlidingLens id={id} isActive={isActive} />
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={classNames(
                  "flex h-11 items-center justify-center rounded-pill px-1.5 text-center text-body transition duration-select ease-out motion-safe:active:scale-98 sm:px-3.75 lg:h-9",
                  isActive
                    ? "font-semibold"
                    : classNames(IDLE_ROW, "font-medium"),
                )}
              >
                <SteadyLabel>{label}</SteadyLabel>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
