"use client";

import { useLayoutEffect, useRef } from "react";
import { ACTIVE_LENS, IDLE_ROW } from "@/components/ui/active-lens";
import type { CaseStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { EASE_CALM, prefersReducedMotion } from "@/lib/motion";
import { useActiveSection } from "@/lib/use-active-section";

type CaseNavProps = {
  items: CaseStudy["nav"];
};

const SLIDE_MS = 280;

/**
 * Section links. The active one follows the scroll. Every link has its own
 * lens, and the new one starts from the place of the previous one. Without
 * JavaScript the first link simply stays active.
 */
export const CaseNav = ({ items }: CaseNavProps) => {
  const activeId = useActiveSection(items.map(({ id }) => id));
  const listRef = useRef<HTMLUListElement>(null);
  const previousLensRef = useRef<Element | null>(null);

  useLayoutEffect(() => {
    const lens = listRef.current?.querySelector(`[data-lens="${activeId}"]`);
    const previous = previousLensRef.current;
    if (!lens || lens === previous) return;
    previousLensRef.current = lens;
    if (!previous || prefersReducedMotion()) return;

    // Read before cancelling: the previous lens may still be on its way.
    const from = previous.getBoundingClientRect();
    [previous, lens].forEach((element) =>
      element.getAnimations().forEach((animation) => animation.cancel()),
    );
    const to = lens.getBoundingClientRect();
    lens.animate(
      {
        transform: [
          `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})`,
          "none",
        ],
      },
      { duration: SLIDE_MS, easing: EASE_CALM },
    );
  }, [activeId]);

  return (
    <nav
      aria-label="Case sections"
      className="isolate rounded-pill bg-glass-track p-0.75 shadow-glass-track"
    >
      <ul ref={listRef} className="flex gap-0.5">
        {items.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id} className="relative max-md:flex-1">
              <span
                aria-hidden="true"
                data-lens={id}
                className={classNames(
                  "absolute inset-0 -z-10 origin-left",
                  !isActive && "opacity-0",
                )}
              >
                <span
                  className={classNames(
                    ACTIVE_LENS,
                    "block size-full rounded-pill",
                  )}
                />
              </span>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={classNames(
                  "flex h-11 items-center justify-center rounded-pill px-2 text-body transition duration-select ease-out motion-on:active:scale-98 sm:px-3.75 lg:h-9",
                  isActive
                    ? "font-semibold"
                    : classNames(IDLE_ROW, "font-medium"),
                )}
              >
                {/* The hidden bold copy keeps the width when a link activates. */}
                <span
                  data-label={label}
                  className="flex flex-col items-center after:invisible after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-label)]"
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
