import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

/**
 * For every anchor of a case: room for the sticky header above a section. Not
 * more than the header and the gap in `useActiveSection`, or a click on a nav
 * item would leave the item before it active.
 */
export const ANCHOR_OFFSET =
  "scroll-mt-[calc(3.25rem+env(safe-area-inset-top))] md:scroll-mt-21 lg:scroll-mt-19";

type CaseSectionProps = {
  children: ReactNode;
  /** Anchor of a nav item. Sections without one belong to the item above. */
  id?: string;
  className?: string;
};

export const CaseSection = ({
  children,
  id,
  className,
}: CaseSectionProps) => (
  <section
    id={id}
    className={classNames(ANCHOR_OFFSET, "flex flex-col", className)}
  >
    {children}
  </section>
);
