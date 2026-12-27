"use client";

import { useRef, type ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import { useHideOnScroll } from "@/lib/use-hide-on-scroll";

type CaseHeaderBarProps = {
  children: ReactNode;
  /** The bar stands on a dark page. */
  isDark: boolean;
};

/**
 * Sticky bar of a case. On wide screens it is glass over the hero: the box has
 * no height, so the hero starts at the top of the card. On phones it is a solid
 * strip that starts below the hero, and leaves while the reader scrolls down.
 */
export const CaseHeaderBar = ({ children, isDark }: CaseHeaderBarProps) => {
  const stickyRef = useRef<HTMLDivElement>(null);
  const isHidden = useHideOnScroll(stickyRef);

  return (
    <div
      ref={stickyRef}
      className="sticky top-0 z-20 max-md:order-1 max-md:h-auto md:h-0"
    >
      <div
        className={classNames(
          "px-2 pt-[calc(0.5rem+env(safe-area-inset-top))] max-md:pb-2 md:px-5.25 md:pt-4",
          isDark ? "max-md:bg-surface-night" : "max-md:bg-surface",
          "max-md:transition max-md:duration-lift max-md:ease-out max-md:focus-within:translate-y-0 max-md:focus-within:opacity-100",
          isHidden && "max-md:-translate-y-full max-md:opacity-0",
        )}
      >
        <div className="glass-rim rounded-pill bg-glass bg-sheen shadow-glass-panel backdrop-blur-glass not-supports-backdrop-filter:bg-surface max-md:bg-surface">
          {children}
        </div>
      </div>
    </div>
  );
};
