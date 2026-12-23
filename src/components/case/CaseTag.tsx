import type { ReactNode } from "react";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { ACTIVE_LENS } from "@/components/ui/active-lens";
import { MEDIA_CAPTION } from "@/components/ui/media-caption";
import { classNames } from "@/lib/class-names";

export type CaseTagVariant =
  | "glass"
  | "dark"
  | "mono"
  | "plain"
  | "quiet"
  | "outline";

type CaseTagProps = {
  children: ReactNode;
  isSmall?: boolean;
  /** Smallest size, for the name of a screen on its picture. */
  isCaption?: boolean;
  /** Only for `glass`: stays on a picture that is unclear without it. */
  isAlwaysVisible?: boolean;
  /** Only for `mono`. */
  isLarge?: boolean;
  /**
   * `dark` and `mono` are for dark pages; `mono` is plain accent text.
   * `plain` is accent text in the font of the page.
   * `quiet` is grey text in Montserrat.
   * `outline` is a thin frame with small capitals.
   */
  variant?: CaseTagVariant;
  /** Only for `outline`: takes the text colour of its parent. */
  isInherited?: boolean;
  className?: string;
};

/**
 * Topic of a section or a card, in a glass pill by default. Not interactive.
 * On a picture the pill shows only while the picture is hovered or focused.
 */
export const CaseTag = ({
  children,
  isSmall = false,
  isCaption = false,
  isAlwaysVisible = false,
  isLarge = false,
  variant = "glass",
  isInherited = false,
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

  if (variant === "plain") {
    return (
      <p
        className={classNames(
          "text-body-sm font-medium tracking-caps text-case-accent",
          className,
        )}
      >
        {children}
      </p>
    );
  }

  if (variant === "quiet") {
    return (
      <p
        className={classNames(
          "font-montserrat text-note text-ink-secondary",
          className,
        )}
      >
        {children}
      </p>
    );
  }

  if (variant === "outline") {
    return (
      <p className={classNames("flex", className)}>
        <span
          className={classNames(
            "rounded-tag border border-current font-mulish text-badge font-bold tracking-wider uppercase",
            isSmall ? "px-3 py-1" : "px-3.5 py-2",
            !isInherited && "text-case-accent-text",
          )}
        >
          {children}
        </span>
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
          !isAlwaysVisible && MEDIA_CAPTION,
          "max-w-full rounded-pill px-3.75 py-2 text-ink-body backdrop-blur-control",
          isCaption && "text-caption font-medium",
          !isCaption && (isSmall ? "text-body-sm" : "text-body"),
        )}
      >
        {children}
      </span>
    </p>
  );
};
