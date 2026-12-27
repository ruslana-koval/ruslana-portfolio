import type { ReactNode } from "react";
import type { CaseSectionId } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

/** For every anchor of a case: room for the sticky header above a section. */
export const ANCHOR_OFFSET =
  "scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-26";

type CaseSectionProps = {
  children: ReactNode;
  /** Anchor for the case nav. */
  id?: string;
  /** Nav item to highlight, when it is not the one of the section above. */
  navId?: CaseSectionId;
  className?: string;
};

export const CaseSection = ({
  children,
  id,
  navId,
  className,
}: CaseSectionProps) => (
  <section
    id={id}
    data-nav-section={navId ?? id}
    className={classNames(ANCHOR_OFFSET, "flex flex-col", className)}
  >
    {children}
  </section>
);
