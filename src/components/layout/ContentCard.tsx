import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { classNames } from "@/lib/class-names";

type ContentCardProps = {
  children: ReactNode;
  /** Case studies: sections run edge to edge and set their own padding. */
  isFullBleed?: boolean;
  /** Dark page. The content sets `data-scheme="dark"` where it needs it. */
  isDark?: boolean;
};

/** Shared with full-bleed sections, so all pages line up. */
export const SIDE_PADDING = "px-5 sm:px-10 xl:px-gutter";

/** Cancels `SIDE_PADDING`, so a block runs to the edges of the card. */
export const FULL_BLEED = "-mx-5 sm:-mx-10 xl:-mx-gutter";

/** White main area. Holds the page content and the footer. */
export const ContentCard = ({
  children,
  isFullBleed = false,
  isDark = false,
}: ContentCardProps) => (
  <div
    className={classNames(
      "flex flex-1 flex-col overflow-clip rounded-content pb-10",
      isDark ? "bg-surface-night" : "bg-surface",
    )}
  >
    <main
      className={classNames(
        "flex-1",
        !isFullBleed && classNames(SIDE_PADDING, "pt-8 sm:pt-14"),
      )}
    >
      {children}
    </main>
    <div
      data-scheme={isDark ? "dark" : undefined}
      className={classNames(SIDE_PADDING, isFullBleed ? "pt-14" : "pt-14 sm:pt-22")}
    >
      <Footer />
    </div>
  </div>
);
