"use client";

import { RecommendationCard } from "@/components/home/RecommendationCard";
import { IconButton } from "@/components/ui/IconButton";
import { RECOMMENDATIONS } from "@/content/home";
import { PROFILE } from "@/content/site";
import { classNames } from "@/lib/class-names";
import { useCarousel } from "@/lib/use-carousel";

export const RecommendationsSection = () => {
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
    <section
      aria-labelledby="recommendations-title"
      className="flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="recommendations-title" className="text-h2">
          {RECOMMENDATIONS.title}
        </h2>
        <div className="flex items-center justify-between gap-4 max-sm:w-full">
          <a
            href={PROFILE.recommendationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-glyph text-body-lg text-ink-secondary underline underline-offset-2 transition-colors duration-hover ease-out hover:text-ink max-lg:min-h-11"
          >
            {RECOMMENDATIONS.seeAllLabel}
          </a>
          {/* `aria-disabled` keeps keyboard focus on the button at the ends. */}
          <div className="flex shrink-0 gap-2">
            <IconButton
              icon="chevron-left"
              label={RECOMMENDATIONS.previousLabel}
              variant="glass"
              aria-disabled={!canGoPrevious}
              onClick={goToPrevious}
            />
            <IconButton
              icon="chevron-right"
              label={RECOMMENDATIONS.nextLabel}
              variant="glass"
              aria-disabled={!canGoNext}
              onClick={goToNext}
            />
          </div>
        </div>
      </div>
      {/* `relative` is needed by `useCarousel` and keeps the cards' sr-only
          text inside the row. On phones the row runs to the edge of the page. */}
      <div
        {...viewportProps}
        role="group"
        aria-label={RECOMMENDATIONS.title}
        tabIndex={0}
        className={classNames(
          "scrollbar-hidden relative overflow-x-auto overscroll-x-contain rounded-panel select-none max-sm:-mx-5 max-sm:scroll-px-5 max-sm:rounded-none max-sm:px-5",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          isSnapPaused ? "snap-none" : "snap-x snap-mandatory",
        )}
      >
        {/* `after` plus the gap is the page margin behind the last card. */}
        <ul className="flex gap-4 max-sm:after:w-1 max-sm:after:shrink-0">
          {RECOMMENDATIONS.items.map((recommendation) => (
            <li
              key={recommendation.name}
              data-carousel-item
              className="w-11/12 max-w-91 shrink-0 snap-start"
            >
              <RecommendationCard recommendation={recommendation} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
