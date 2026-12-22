import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type ChipSize = "sm" | "compact" | "md";

type ChipProps = {
  children: ReactNode;
  size?: ChipSize;
  /** Turns the chip into an external link that opens in a new tab. */
  href?: string;
};

const BASE =
  "inline-flex items-center rounded-pill border border-line text-ink";

const SIZES: Record<ChipSize, string> = {
  sm: "bg-surface px-3 py-1.5 text-body-sm font-semibold", // Project Chip
  compact: "bg-surface px-3.5 py-1.5 text-body", // About photo cloud
  md: "px-3.5 py-2 text-body-lg", // Client Chip
};

export const Chip = ({ children, size = "md", href }: ChipProps) => {
  const className = classNames(BASE, SIZES[size]);

  if (href === undefined) {
    return <span className={className}>{children}</span>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classNames(
        className,
        "transition duration-hover ease-out hover:shadow-glass-thumb active:bg-surface-subtle active:duration-press motion-safe:active:scale-98 max-lg:min-h-11",
      )}
    >
      {children}
    </a>
  );
};
