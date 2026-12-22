import { ACTIVE_LENS, IDLE_ROW } from "@/components/ui/active-lens";
import { classNames } from "@/lib/class-names";

type SegmentedControlProps<Value extends string> = {
  /** Describes the group to screen readers, for example "Filter projects". */
  label: string;
  options: ReadonlyArray<{ value: Value; label: string }>;
  value: Value;
  onChange: (value: Value) => void;
};

/** Pill filter: the selected option floats on the track as a glass lens. */
export const SegmentedControl = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) => (
  <div
    role="group"
    aria-label={label}
    className="inline-flex gap-0.5 rounded-pill bg-glass-track p-0.75 shadow-glass-track"
  >
    {options.map((option) => {
      const isSelected = option.value === value;

      return (
        <button
          key={option.value}
          type="button"
          aria-pressed={isSelected}
          onClick={() => onChange(option.value)}
          className={classNames(
            "h-11 rounded-pill px-3.75 text-body transition duration-select ease-out lg:h-9",
            isSelected
              ? classNames(ACTIVE_LENS, "font-semibold")
              : classNames(IDLE_ROW, "font-medium"),
          )}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);
