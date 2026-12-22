import { CaseTag } from "@/components/case/CaseTag";
import { StepBadge } from "@/components/case/StepBadge";
import type { FlowStep } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type BookingStepTextProps = Pick<FlowStep, "title" | "number" | "captions"> & {
  isFirst: boolean;
  className?: string;
};

/** Numbered tile of a step with its caption. */
export const BookingStepText = ({
  title,
  number,
  captions,
  isFirst,
  className,
}: BookingStepTextProps) => (
  <div className={classNames("flex flex-col gap-4", className)}>
    {number ? (
      <StepBadge title={title} number={number} isAccent={isFirst} />
    ) : (
      <CaseTag variant="mono">{title}</CaseTag>
    )}
    {captions.map((caption) => (
      <p key={caption} className="max-w-72 text-body @4xl:text-body-lg">
        {caption}
      </p>
    ))}
  </div>
);
