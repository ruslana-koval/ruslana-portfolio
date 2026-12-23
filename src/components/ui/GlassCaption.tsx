import type { ReactNode } from "react";
import { MEDIA_CAPTION } from "@/components/ui/media-caption";
import { classNames } from "@/lib/class-names";

type GlassCaptionProps = {
  children: ReactNode;
  /** Small, clear and always visible: sits on a dark page, not on a picture. */
  isLight?: boolean;
  className?: string;
};

/**
 * Pill caption over an image, shown while the image is hovered or focused.
 * Position it with `className`.
 */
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
        : classNames("bg-glass-caption text-body-sm", MEDIA_CAPTION),
      className,
    )}
  >
    {children}
  </span>
);
