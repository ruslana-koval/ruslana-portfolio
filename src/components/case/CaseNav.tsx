"use client";

import { IDLE_ROW } from "@/components/ui/active-lens";
import { SlidingLens } from "@/components/ui/SlidingLens";
import { SteadyLabel } from "@/components/ui/SteadyLabel";
import type { CaseStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useActiveInView } from "@/lib/use-active-in-view";
import { useActiveSection } from "@/lib/use-active-section";
import { useSlidingLens } from "@/lib/use-sliding-lens";

type CaseNavProps = {
  items: CaseStudy["nav"];
};

/**
 * Section links. The active one follows the scroll. On phones the row scrolls
 * sideways when the links do not fit.
 */
export const CaseNav = ({ items }: CaseNavProps) => {
  const activeId = useActiveSection(items.map(({ id }) => id));
  const rowRef = useActiveInView<HTMLElement>(activeId);
  const listRef = useSlidingLens<HTMLUListElement>(activeId);

  return (
    <nav
      ref={rowRef}
      aria-label="Case sections"
      className="scrollbar-hidden isolate min-w-0 rounded-pill bg-glass-track p-0.75 shadow-glass-track max-md:h-10 max-md:snap-x max-md:scroll-px-0.75 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain"
    >
      <ul ref={listRef} className="flex gap-0.5 max-md:h-full max-md:w-max max-md:min-w-full">
        {items.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id} className="relative max-md:flex-auto max-md:snap-center">
              <SlidingLens id={id} isActive={isActive} />
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={classNames(
                  "flex h-full items-center justify-center rounded-pill px-3 text-center text-body-sm whitespace-nowrap transition duration-select ease-out motion-safe:active:scale-98 md:h-11 md:px-3.75 md:text-body lg:h-9",
                  // The touch area fills the bar, also around the highlight.
                  "max-md:after:absolute max-md:after:inset-x-0 max-md:after:-inset-y-0.75",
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
