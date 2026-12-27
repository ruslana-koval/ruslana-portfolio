"use client";

import { IDLE_ROW } from "@/components/ui/active-lens";
import { SlidingLens } from "@/components/ui/SlidingLens";
import { SteadyLabel } from "@/components/ui/SteadyLabel";
import type { CaseStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { landOnSection } from "@/lib/land-on-section";
import { useActiveInView } from "@/lib/use-active-in-view";
import { useActiveSection } from "@/lib/use-active-section";
import { useOverflowEdges } from "@/lib/use-overflow-edges";
import { useSlidingLens } from "@/lib/use-sliding-lens";

type CaseNavProps = {
  items: CaseStudy["nav"];
};

/**
 * Section links. The active one follows the scroll. On phones the row scrolls
 * sideways when the links do not fit, and fades where more links follow.
 */
export const CaseNav = ({ items }: CaseNavProps) => {
  const activeId = useActiveSection(items.map(({ id }) => id));
  const rowRef = useActiveInView<HTMLElement>(activeId);
  const listRef = useSlidingLens<HTMLUListElement>(activeId);
  useOverflowEdges(rowRef);

  return (
    <div className="relative isolate min-w-0 before:absolute before:inset-0 before:-z-10 before:rounded-pill before:bg-glass-track before:shadow-glass-track max-md:before:inset-y-1">
      <nav
        ref={rowRef}
        aria-label="Case sections"
        className="scrollbar-hidden isolate rounded-pill p-0.75 max-md:h-11 max-md:py-1.75 max-md:data-overflow-start:mask-l-from-[calc(100%-2.5rem)] max-md:data-overflow-end:mask-r-from-[calc(100%-2.5rem)] max-md:snap-x max-md:scroll-px-0.75 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain"
      >
        <ul ref={listRef} className="flex gap-0.5 max-md:h-full max-md:w-max max-md:min-w-full">
          {items.map(({ id, label }) => {
            const isActive = id === activeId;

            return (
              <li key={id} className="relative max-md:flex-auto max-md:snap-center">
                <SlidingLens id={id} isActive={isActive} />
                <a
                  href={`#${id}`}
                  onClick={() => landOnSection(id)}
                  aria-current={isActive ? "location" : undefined}
                  className={classNames(
                    "flex h-full items-center justify-center rounded-pill px-3 text-center text-body-sm whitespace-nowrap transition duration-select ease-out motion-safe:active:scale-98 md:h-11 md:px-3.75 md:text-body lg:h-9",
                    // The track is 36px high, but the touch area is 44px.
                    "max-md:after:absolute max-md:after:inset-x-0 max-md:after:-inset-y-1.75",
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
    </div>
  );
};
