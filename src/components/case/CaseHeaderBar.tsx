"use client";

import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import { useHideOnScroll } from "@/lib/use-hide-on-scroll";

type CaseHeaderBarProps = { children: ReactNode };

/**
 * Floating bar of a case. On phones it is almost solid, because text is
 * readable through the glass, and it leaves while the reader scrolls down.
 */
export const CaseHeaderBar = ({ children }: CaseHeaderBarProps) => {
  const isHidden = useHideOnScroll();

  return (
    <div
      className={classNames(
        "px-2 pt-[calc(0.5rem+env(safe-area-inset-top))] md:px-5.25 md:pt-4",
        "max-md:transition max-md:duration-lift max-md:ease-out max-md:focus-within:translate-y-0 max-md:focus-within:opacity-100",
        isHidden && "max-md:-translate-y-full max-md:opacity-0",
      )}
    >
      <div className="glass-rim rounded-pill bg-glass bg-sheen shadow-glass-panel backdrop-blur-glass not-supports-backdrop-filter:bg-surface max-md:bg-surface/95">
        {children}
      </div>
    </div>
  );
};
