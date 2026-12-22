import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { FlowStep } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { formatOrdinal } from "@/lib/format-ordinal";

type BookingStepProps = FlowStep & {
  index: number;
};

/**
 * On wide screens the steps zigzag, and each arrow starts at its own step.
 * Placement by step: how far the step moves up next to the previous one, and
 * where its arrow is.
 */
const STEP_OFFSETS = ["", "@4xl:-mt-39.25", "", "@4xl:-mt-4", "", "@4xl:-mt-4"];
const ARROW_PLACEMENTS = [
  "top-14 left-83",
  "top-107 right-24",
  "top-115.25 left-20",
  "top-101.25 right-82",
  "top-111.75 left-20",
];

/** Phone with a numbered card and a note next to it. */
export const BookingStep = ({
  title,
  text,
  image,
  arrow,
  index,
}: BookingStepProps) => {
  const isFirst = index === 0;
  const isOnRight = index % 2 === 1;

  return (
    <li
      className={classNames(
        "relative",
        STEP_OFFSETS[index],
        isOnRight ? "@4xl:self-end" : "@4xl:self-start",
      )}
    >
      <Reveal
        className={classNames(
          "flex justify-center gap-4",
          isOnRight && "@4xl:flex-row-reverse",
        )}
      >
        <Image
          {...image}
          alt={image.alt}
          sizes="200px"
          className="h-auto w-44 shrink-0 self-start @sm:w-50"
        />
        <div className="flex min-w-0 flex-col items-start justify-between gap-6">
          <div
            className={classNames(
              "flex flex-col items-start gap-1.5 rounded-3xl px-4 pt-4 pb-3.5",
              isFirst
                ? "bg-case-ember"
                : "border border-line-faint bg-surface-subtle",
            )}
          >
            <h3 className="rounded-pill border border-glass-dark-rim bg-glass-poster px-3 py-1.5 text-caption font-medium">
              {title}
            </h3>
            <p
              aria-hidden="true"
              className="font-oswald text-impact leading-none"
            >
              {formatOrdinal(index)}
            </p>
          </div>
          <p className="max-w-30 text-caption @4xl:max-w-26 font-medium">{text}</p>
        </div>
      </Reveal>
      {arrow && (
        <Image
          {...arrow}
          alt=""
          className={classNames(
            "absolute max-w-none @max-4xl:hidden",
            ARROW_PLACEMENTS[index],
          )}
        />
      )}
    </li>
  );
};
