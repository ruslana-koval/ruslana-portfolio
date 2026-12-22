import type { ReactNode } from "react";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { ACTIVE_LENS } from "@/components/ui/active-lens";
import { classNames } from "@/lib/class-names";

export type CaseTagVariant = "glass" | "dark" | "mono";

type CaseTagProps = {
  children: ReactNode;
  isSmall?: boolean;
  /** Only for `mono`. */
  isLarge?: boolean;
  /** `dark` and `mono` are for dark pages; `mono` is plain accent text. */
  variant?: CaseTagVariant;
  className?: string;
};

/** Topic of a section or a card, in a glass pill by default. Not interactive. */
export const CaseTag = ({
  children,
  isSmall = false,
  isLarge = false,
  variant = "glass",
  className,
}: CaseTagProps) => {
  if (variant === "mono") {
    return (
      <p
        className={classNames(
          "font-mono text-case-accent",
          isLarge ? "text-base" : "text-body",
          className,
        )}
      >
        {children}
      </p>
    );
  }

  if (variant === "dark") {
    return (
      <p className={classNames("flex", className)}>
        <GlassCaption>{children}</GlassCaption>
      </p>
    );
  }

  return (
    <p className={classNames("flex", className)}>
      <span
        className={classNames(
          ACTIVE_LENS,
          "max-w-full rounded-pill px-3.75 py-2 text-ink-body backdrop-blur-control",
          isSmall ? "text-body-sm" : "text-body",
        )}
      >
        {children}
      </span>
    </p>
  );
};
