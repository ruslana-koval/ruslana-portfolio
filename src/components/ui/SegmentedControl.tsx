"use client";

import { IDLE_ROW } from "@/components/ui/active-lens";
import { SlidingLens } from "@/components/ui/SlidingLens";
import { SteadyLabel } from "@/components/ui/SteadyLabel";
import { classNames } from "@/lib/class-names";
import { useSlidingLens } from "@/lib/use-sliding-lens";

type SegmentedControlProps<Value extends string> = {
  /** Describes the group to screen readers, for example "Filter projects". */
  label: string;
  options: ReadonlyArray<{ value: Value; label: string }>;
  value: Value;
  onChange: (value: Value) => void;
};

/** Pill filter: the glass lens slides to the selected option. */
export const SegmentedControl = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) => {
  const groupRef = useSlidingLens<HTMLDivElement>(value);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={label}
      className="isolate inline-flex gap-0.5 rounded-pill bg-glass-track p-0.75 shadow-glass-track"
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <span key={option.value} className="relative">
            <SlidingLens id={option.value} isActive={isSelected} />
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option.value)}
              className={classNames(
                "h-11 rounded-pill px-3.75 text-body transition duration-select ease-out motion-safe:active:scale-98 lg:h-9",
                isSelected
                  ? "font-semibold"
                  : classNames(IDLE_ROW, "font-medium"),
              )}
            >
              <SteadyLabel>{option.label}</SteadyLabel>
            </button>
          </span>
        );
      })}
    </div>
  );
};
