import { classNames } from "@/lib/class-names";
import { formatOrdinal } from "@/lib/format-ordinal";

type StepBadgeProps = {
  title: string;
  index: number;
};

/** Name and number of a step. The first one is highlighted. */
export const StepBadge = ({ title, index }: StepBadgeProps) => (
  <div
    className={classNames(
      "flex w-fit flex-col items-start gap-1.5 rounded-3xl px-4 pt-4 pb-3.5",
      index === 0
        ? "bg-case-ember"
        : "border border-line-faint bg-surface-subtle",
    )}
  >
    <h3 className="rounded-pill border border-glass-dark-rim bg-glass-poster px-3 py-1.5 text-caption font-medium">
      {title}
    </h3>
    <p aria-hidden="true" className="font-oswald text-impact leading-none">
      {formatOrdinal(index)}
    </p>
  </div>
);
