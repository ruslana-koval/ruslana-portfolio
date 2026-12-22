import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type ChipSize = "sm" | "md";

type ChipProps = {
  children: ReactNode;
  size?: ChipSize;
};

const SIZES: Record<ChipSize, string> = {
  sm: "bg-surface px-3 py-1.5 text-body-sm font-semibold", // Project Chip
  md: "px-3.5 py-2 text-body-lg", // Client Chip
};

export const Chip = ({ children, size = "md" }: ChipProps) => (
  <span
    className={classNames(
      "inline-flex items-center rounded-pill border border-line text-ink",
      SIZES[size],
    )}
  >
    {children}
  </span>
);
