import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type CaseHeaderBarProps = {
  children: ReactNode;
  /** The bar stands on a dark page. */
  isDark: boolean;
};

/**
 * Sticky bar of a case. It is always visible and solid, so no text shows
 * through. On wide screens it is a pill over the hero: the box has no height, so
 * the hero starts at the top of the card. On phones it is a strip below the hero.
 */
export const CaseHeaderBar = ({ children, isDark }: CaseHeaderBarProps) => (
  <div
    data-case-bar
    data-scheme={isDark ? "dark" : undefined}
    className="sticky top-0 z-20 max-md:order-1 md:h-0"
  >
    <div
      className={classNames(
        "px-2 pt-[env(safe-area-inset-top)] max-md:border-b max-md:bg-surface md:px-5.25 md:pt-4",
        isDark ? "border-line-night" : "border-line",
      )}
    >
      <div className="rounded-pill md:glass-rim md:bg-surface md:shadow-glass-panel">
        {children}
      </div>
    </div>
  </div>
);
