"use client";

import { IDLE_ROW } from "@/components/ui/active-lens";
import { SlidingLens } from "@/components/ui/SlidingLens";
import { SteadyLabel } from "@/components/ui/SteadyLabel";
import { classNames } from "@/lib/class-names";
import { useSlidingLens } from "@/lib/use-sliding-lens";

type SegmentedControlVariant = "glass" | "plain" | "accent";

const VARIANTS: Record<
  SegmentedControlVariant,
  {
    group: string;
    option: string;
    lens?: string;
    selected?: string;
    idle: string;
  }
> = {
  glass: {
    group: "gap-0.5 bg-glass-track p-0.75 shadow-glass-track",
    option: "px-3.75 text-body",
    idle: IDLE_ROW,
  },
  plain: {
    group: "flex-wrap gap-1 sm:gap-2",
    option: "px-3.5 text-body",
    idle: classNames(IDLE_ROW, "text-ink-secondary"),
  },
  accent: {
    group: "gap-0.5 border border-line-faint bg-glass-poster p-1 max-sm:max-w-full max-sm:flex-wrap max-sm:justify-center max-sm:rounded-3xl",
    option: "px-1.75 text-body-sm sm:px-4.5 sm:text-body",
    lens: "bg-case-accent",
    selected: "text-ink-inverse",
    idle: "text-on-cover-meta hover:text-ink-inverse active:bg-glass-poster",
  },
};

type SegmentedControlProps<Value extends string> = {
  /** Describes the group to screen readers, for example "Filter projects". */
  label: string;
  options: ReadonlyArray<{ value: Value; label: string }>;
  value: Value;
  onChange: (value: Value) => void;
  /** `plain` has no track. `accent` is for dark panels inside a case. */
  variant?: SegmentedControlVariant;
};

/** Pill filter: the glass lens slides to the selected option. */
export const SegmentedControl = <Value extends string>({
  label,
  options,
  value,
  onChange,
  variant = "glass",
}: SegmentedControlProps<Value>) => {
  const groupRef = useSlidingLens<HTMLDivElement>(value);
  const look = VARIANTS[variant];

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={label}
      className={classNames(
        "isolate inline-flex rounded-pill",
        look.group,
      )}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <span key={option.value} className="relative">
            <SlidingLens
              id={option.value}
              isActive={isSelected}
              className={look.lens}
            />
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option.value)}
              className={classNames(
                "h-11 rounded-pill max-lg:min-w-11 transition duration-select ease-out motion-safe:active:scale-98 lg:h-9",
                look.option,
                isSelected
                  ? classNames(look.selected, "font-semibold")
                  : classNames(look.idle, "font-medium"),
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
