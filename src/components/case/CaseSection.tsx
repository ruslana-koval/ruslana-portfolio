import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type CaseSectionProps = {
  children: ReactNode;
  /** Anchor for the case nav. */
  id?: string;
  className?: string;
};

export const CaseSection = ({ children, id, className }: CaseSectionProps) => (
  <section
    id={id}
    // Leaves room for the sticky header when the nav jumps here.
    className={classNames("flex scroll-mt-26 flex-col", className)}
  >
    {children}
  </section>
);
