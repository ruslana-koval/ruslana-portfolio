"use client";

import type { ReactNode } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { Reveal } from "@/components/ui/Reveal";
import { classNames } from "@/lib/class-names";
import { useCarousel } from "@/lib/use-carousel";

export type CarouselLabels = {
  /** Name of the row for screen readers. */
  label: string;
  previousLabel: string;
  nextLabel: string;
};

type CarouselProps = CarouselLabels & {
  /** Shown on the left, in line with the buttons. */
  heading?: ReactNode;
  /** Shown next to the buttons. */
  action?: ReactNode;
  items: Array<{ key: string; content: ReactNode; className: string }>;
  /** How far the row runs past its column, and its corners. */
  viewportClassName?: string;
  /** Gap between cards and the space behind the last one. */
  trackClassName?: string;
};

/** Row of cards with native scrolling, snapping and arrow buttons. */
export const Carousel = ({
  label,
  previousLabel,
  nextLabel,
  heading,
  action,
  items,
  viewportClassName,
  trackClassName,
}: CarouselProps) => {
  const {
    canGoPrevious,
    canGoNext,
    isDragging,
    isSnapPaused,
    goToPrevious,
    goToNext,
    viewportProps,
  } = useCarousel();

  return (
    <div className="flex flex-col gap-6">
      <Reveal className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {heading}
        <div
          className={classNames(
            "ml-auto flex items-center justify-between gap-4",
            action !== undefined && "max-sm:w-full",
          )}
        >
          {action}
          {/* `aria-disabled` keeps keyboard focus on the button at the ends. */}
          <div className="flex shrink-0 gap-2">
            <IconButton
              icon="chevron-left"
              label={previousLabel}
              variant="glass"
              aria-disabled={!canGoPrevious}
              onClick={goToPrevious}
            />
            <IconButton
              icon="chevron-right"
              label={nextLabel}
              variant="glass"
              aria-disabled={!canGoNext}
              onClick={goToNext}
            />
          </div>
        </div>
      </Reveal>
      {/* `relative` is needed by `useCarousel` and keeps the cards' sr-only
          text inside the row. */}
      <div
        {...viewportProps}
        role="group"
        aria-label={label}
        tabIndex={0}
        className={classNames(
          "scrollbar-hidden relative overflow-x-auto overflow-y-hidden overscroll-x-contain select-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          isSnapPaused ? "snap-none" : "snap-x snap-mandatory",
          viewportClassName,
        )}
      >
        <ul className={classNames("flex", trackClassName)}>
          {items.map(({ key, content, className }) => (
            <li
              key={key}
              data-carousel-item
              className={classNames("shrink-0 snap-start", className)}
            >
              {content}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
