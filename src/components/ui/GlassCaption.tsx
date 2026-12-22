import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type GlassCaptionProps = {
  children: ReactNode;
  /** Small and clear, for a dark page instead of a picture. */
  isLight?: boolean;
  className?: string;
};

/** Pill caption over an image. Position it with `className`. */
export const GlassCaption = ({
  children,
  isLight = false,
  className,
}: GlassCaptionProps) => (
  <span
    className={classNames(
      "inline-flex max-w-full items-center rounded-pill border border-glass-dark-rim px-3.5 py-2 font-medium text-ink-inverse backdrop-blur-caption not-supports-backdrop-filter:bg-canvas",
      isLight
        ? "bg-glass-poster text-caption"
        : "bg-glass-caption text-body-sm",
      className,
    )}
  >
    {children}
  </span>
);
