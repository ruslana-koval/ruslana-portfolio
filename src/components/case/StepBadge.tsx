import { classNames } from "@/lib/class-names";

type StepBadgeProps = {
  title: string;
  number: string;
  isAccent?: boolean;
};

/** Name and number of a step. */
export const StepBadge = ({
  title,
  number,
  isAccent = false,
}: StepBadgeProps) => (
  <div
    className={classNames(
      "flex w-fit flex-col items-start gap-1.5 rounded-3xl px-4 pt-4 pb-3.5",
      isAccent
        ? "bg-case-ember-fade"
        : "border border-line-faint bg-surface-subtle",
    )}
  >
    <h3 className="rounded-pill border border-glass-dark-rim bg-glass-poster px-3 py-1.5 text-caption font-medium">
      {title}
    </h3>
    <p aria-hidden="true" className="font-oswald text-impact leading-none">
      {number}
    </p>
  </div>
);
