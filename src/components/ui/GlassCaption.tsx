import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type GlassCaptionProps = {
  children: ReactNode;
  className?: string;
};

/** Pill caption over an image. Position it with `className`. */
export const GlassCaption = ({ children, className }: GlassCaptionProps) => (
  <span
    className={classNames(
      "inline-flex max-w-full items-center rounded-pill border border-glass-dark-rim bg-glass-caption px-3.5 py-2 text-body-sm font-medium text-ink-inverse backdrop-blur-caption not-supports-backdrop-filter:bg-canvas",
      className,
    )}
  >
    {children}
  </span>
);
