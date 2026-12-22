import { Reveal } from "@/components/ui/Reveal";

type ProcessStepsProps = {
  steps: string[];
};

const formatNumber = (index: number) => String(index + 1).padStart(2, "0");

/** Numbered stages on a line: vertical on narrow screens, then horizontal. */
export const ProcessSteps = ({ steps }: ProcessStepsProps) => (
  <Reveal className="rounded-cover border border-window bg-surface p-5 @xl:px-0 @xl:pb-8">
    <ol className="relative flex flex-col gap-5 @xl:flex-row @xl:gap-0">
      <li
        aria-hidden="true"
        className="absolute inset-y-8 left-7 w-0.5 bg-linear-to-b from-case-accent to-case-accent-line @xl:inset-x-1/8 @xl:top-7.5 @xl:bottom-auto @xl:h-0.5 @xl:w-auto @xl:bg-linear-to-r"
      />
      {steps.map((step, index) => (
        <li
          key={step}
          className="relative flex items-center gap-4 @xl:flex-1 @xl:flex-col @xl:gap-3.5"
        >
          <span className="flex h-15.5 w-14 shrink-0 items-center justify-center rounded-2xl border border-window bg-surface text-title-sm shadow-step">
            {formatNumber(index)}
          </span>
          <span className="text-body text-ink-body @xl:px-2 @xl:text-center">
            {step}
          </span>
        </li>
      ))}
    </ol>
  </Reveal>
);
