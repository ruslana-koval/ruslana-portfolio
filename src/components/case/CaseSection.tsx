import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

/** For every anchor of a case: room for the sticky header above a section. */
export const ANCHOR_OFFSET =
  "scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] md:scroll-mt-26";

type CaseSectionProps = {
  children: ReactNode;
  /** Anchor for the case nav. */
  id?: string;
  className?: string;
};

export const CaseSection = ({ children, id, className }: CaseSectionProps) => (
  <section
    id={id}
    className={classNames(ANCHOR_OFFSET, "flex flex-col", className)}
  >
    {children}
  </section>
);
