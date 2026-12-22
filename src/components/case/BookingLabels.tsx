import { BookingStepText } from "@/components/case/BookingStepText";
import type { FlowStep } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type BookingLabelsProps = {
  steps: FlowStep[];
  step: number;
  className?: string;
};

/** Texts of all steps in one place; only the current one is visible. */
export const BookingLabels = ({
  steps,
  step,
  className,
}: BookingLabelsProps) => (
  <div className={classNames("grid", className)}>
    {steps.map(({ title, number, captions }, index) => (
      <BookingStepText
        key={title}
        title={title}
        number={number}
        captions={captions}
        isFirst={index === 0}
        className={classNames(
          "transition duration-step ease-out [grid-area:1/1]",
          index < step && "-translate-y-2 opacity-0",
          index > step && "translate-y-2 opacity-0",
        )}
      />
    ))}
  </div>
);
