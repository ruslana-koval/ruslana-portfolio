"use client";

import { CharacterCard } from "@/components/case/CharacterCard";
import { IconButton } from "@/components/ui/IconButton";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import type { CharacterContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useActiveInView } from "@/lib/use-active-in-view";
import { useLoopCarousel, wrapIndex } from "@/lib/use-loop-carousel";
import { useOverflowEdges } from "@/lib/use-overflow-edges";

type CharacterCarouselProps = Pick<
  CharacterContent,
  | "triggers"
  | "triggersLabel"
  | "triggerPrefix"
  | "whenLabel"
  | "carousel"
  | "states"
>;

/**
 * Two cards are visible on each side. Two more wait outside, so a jump to the
 * outer card still slides in from the edge.
 */
const OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

const ARROW = "md:absolute md:top-60 md:-translate-1/2 lg:size-10!";

/** Endless row of the character's states with the active one enlarged. */
export const CharacterCarousel = ({
  triggers,
  triggersLabel,
  triggerPrefix,
  whenLabel,
  carousel: { label, previousLabel, nextLabel },
  states,
}: CharacterCarouselProps) => {
  const {
    position,
    activeIndex,
    isPaused,
    move,
    goToIndex,
    regionProps,
    swipeProps,
  } = useLoopCarousel(states.length);
  const active = states[activeIndex];
  const switchRef = useActiveInView<HTMLDivElement>(active.trigger);
  useOverflowEdges(switchRef);

  return (
    <div
      {...regionProps}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className="flex w-full flex-col items-center gap-7"
    >
      {/* On phones the switch scrolls sideways and fades where more follows. */}
      <div
        ref={switchRef}
        className="scrollbar-hidden flex max-md:w-full max-md:min-w-0 max-md:snap-x max-md:scroll-px-4 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:pt-4 max-md:data-overflow-start:mask-l-from-[calc(100%-2.5rem)] max-md:data-overflow-end:mask-r-from-[calc(100%-2.5rem)]"
      >
        <div className="mx-auto shrink-0 max-md:px-4">
          <SegmentedControl
            variant="accent"
            label={triggersLabel}
            options={triggers.map((trigger) => ({ value: trigger, label: trigger }))}
            value={active.trigger}
            onChange={(trigger) =>
              goToIndex(states.findIndex((state) => state.trigger === trigger))
            }
          />
        </div>
      </div>

      {/* Silent during autoplay, so it does not interrupt the reader. */}
      <p aria-live={isPaused ? "polite" : "off"} className="sr-only">
        {active.title}
      </p>

      <div className="relative w-full">
        <div
          {...swipeProps}
          role="group"
          aria-label={active.title}
          tabIndex={0}
          className="relative h-146 touch-pan-y max-[22rem]:h-160 rounded-content select-none [--card-gap:0.75rem] [--card-width:min(18.75rem,82cqw)] [--first-step:calc((var(--card-width)+var(--tile-width))/2+var(--card-gap))] [--next-step:calc(var(--tile-width)+var(--card-gap))] [--tile-width:min(13.75rem,var(--card-width)*0.85)] md:h-126 md:[--card-gap:1rem]"
        >
          {OFFSETS.map((offset) => {
            const cardPosition = position + offset;
            const index = wrapIndex(cardPosition, states.length);

            return (
              <CharacterCard
                key={cardPosition}
                state={states[index]}
                offset={offset}
                order={`${index + 1} of ${states.length}`}
                triggerPrefix={triggerPrefix}
                whenLabel={whenLabel}
                onSelect={() => move(offset)}
              />
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center px-3 max-[22rem]:px-1 md:gap-4 md:px-0">
          <IconButton
            icon="chevron-left"
            label={previousLabel}
            variant="solid"
            onClick={() => move(-1)}
            className={classNames(ARROW, "z-20 md:left-[calc(50%-10.75rem)]")}
          />
          <div className="relative flex min-w-0 items-center">
            <div className="flex min-w-0">
              {states.map(({ id, title }, index) => {
                const isActive = index === activeIndex;
  
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={title}
                    aria-current={isActive}
                    onClick={() => goToIndex(index)}
                    className="flex h-11 w-11 min-w-6 max-[22rem]:min-w-5 cursor-pointer items-center justify-center rounded-pill px-0.75 lg:h-6 lg:w-auto"
                  >
                    <span
                      className={classNames(
                        "h-1.5 rounded-pill",
                        isActive ? "w-5.5 bg-case-accent" : "w-1.5 bg-surface/30",
                      )}
                    />
                  </button>
                );
              })}
            </div>
            <MotionToggle
              variant="solid"
              className="shrink-0 max-md:mx-1 md:absolute md:left-full md:ml-2"
              // The button is 36px, but the touch area is 44px.
              buttonClassName="relative size-9! after:absolute after:-inset-1"
            />
          </div>
          <IconButton
            icon="chevron-right"
            label={nextLabel}
            variant="solid"
            onClick={() => move(1)}
            className={classNames(ARROW, "z-20 md:left-[calc(50%+10.75rem)]")}
          />
        </div>
      </div>
    </div>
  );
};
