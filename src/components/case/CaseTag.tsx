import type { ReactNode } from "react";
import { ACTIVE_LENS } from "@/components/ui/active-lens";
import { classNames } from "@/lib/class-names";

type CaseTagProps = {
  children: ReactNode;
  className?: string;
};

/** Glass pill with the topic of a section or a card. Not interactive. */
export const CaseTag = ({ children, className }: CaseTagProps) => (
  <p className={classNames("flex", className)}>
    <span
      className={classNames(
        ACTIVE_LENS,
        "max-w-full rounded-pill px-3.75 py-2 text-body text-ink-body backdrop-blur-control",
      )}
    >
      {children}
    </span>
  </p>
);
