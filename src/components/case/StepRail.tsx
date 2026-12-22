import type { RefObject } from "react";
import { classNames } from "@/lib/class-names";

type StepRailProps = {
  labels: string[];
  step: number;
  lineRef: RefObject<HTMLSpanElement | null>;
  onSelect: (index: number) => void;
};

/** Vertical progress. Every dot scrolls the page to its step. */
export const StepRail = ({
  labels,
  step,
  lineRef,
  onSelect,
}: StepRailProps) => (
  <nav aria-label="Booking steps" className="relative w-fit">
    {/* From the centre of the first dot to the centre of the last one. */}
    <span
      aria-hidden="true"
      className="absolute inset-y-5.5 left-5.25 w-0.5 bg-line-night"
    >
      <span
        ref={lineRef}
        // The scroll takes over from here, see `useBookingScroll`.
        style={{ transform: "scaleY(0)" }}
        className="block size-full origin-top bg-case-accent"
      />
    </span>
    <ol>
      {labels.map((label, index) => {
        const isCurrent = index === step;
        const isDone = index < step;

        return (
          <li key={label}>
            <button
              type="button"
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => onSelect(index)}
              className="group relative flex h-11 min-w-11 cursor-pointer items-center gap-1 rounded-pill pr-3 text-left text-body-sm"
            >
              <span className="grid size-11 shrink-0 place-items-center">
                <span
                  className={classNames(
                    "relative size-3 rounded-full border-2 transition-transform duration-step ease-out group-hover:scale-125",
                    isCurrent && "scale-150 border-case-accent bg-case-accent",
                    isDone && "border-ink bg-ink",
                    !isCurrent && !isDone && "border-ink-faded bg-surface",
                  )}
                />
              </span>
              <span
                className={classNames(
                  "group-hover:text-ink",
                  isCurrent ? "font-medium text-ink" : "text-ink-muted",
                )}
              >
                {label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  </nav>
);
