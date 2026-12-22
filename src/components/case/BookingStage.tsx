"use client";

import Image from "next/image";
import { CaseTag } from "@/components/case/CaseTag";
import { PhoneFrame } from "@/components/case/PhoneFrame";
import { StepBadge } from "@/components/case/StepBadge";
import { StepRail } from "@/components/case/StepRail";
import type { BookingFlowContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useScrollSteps } from "@/lib/use-scroll-steps";

type BookingStageProps = Pick<BookingFlowContent, "steps" | "payment"> & {
  className?: string;
};

const MOTION = "transition duration-step ease-out";

/** Layers on top of each other; only the current one is visible. */
const getLayerStyle = (index: number, current: number) =>
  classNames(
    MOTION,
    "[grid-area:1/1]",
    index < current && "-translate-y-3 opacity-0",
    index > current && "translate-y-3 opacity-0",
  );

/** A new screen slides over the previous one, as in the app. */
const getScreenStyle = (index: number, current: number) =>
  classNames(
    MOTION,
    "absolute inset-0 size-full",
    index < current && "-translate-x-1/4 opacity-0",
    index > current && "translate-x-full",
  );

/**
 * One phone that goes through the booking while the page scrolls. The stage is
 * pinned inside a tall track, and the scroll position picks the state.
 */
export const BookingStage = ({
  steps,
  payment,
  className,
}: BookingStageProps) => {
  const states = [...steps, payment];
  const { trackRef, lineRef, step, scrollToStep } = useScrollSteps(
    states.length,
  );
  const totalStep = states.findLastIndex(
    ({ total }, index) => total !== undefined && index <= step,
  );

  return (
    <div ref={trackRef} className={classNames("relative h-[490vh]", className)}>
      {/* The top padding keeps the stage clear of the sticky header. */}
      <div className="sticky top-0 grid h-screen grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 pt-22 pb-6 @4xl:gap-16">
        <div className="grid items-center">
          {steps.map(({ title, text }, index) => (
            <div
              key={title}
              className={classNames(
                getLayerStyle(index, step),
                "flex flex-col gap-5",
              )}
            >
              <StepBadge title={title} index={index} />
              <p className="max-w-60 text-body @4xl:text-lg">{text}</p>
            </div>
          ))}
          <div
            className={classNames(
              getLayerStyle(steps.length, step),
              "flex flex-col gap-3",
            )}
          >
            <CaseTag variant="mono">{payment.title}</CaseTag>
            {payment.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body @4xl:text-body-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <PhoneFrame className="h-[min(100vh-8.5rem,43rem)]">
          {states.map(({ title, image }, index) => (
            <Image
              key={title}
              {...image}
              alt={image.alt}
              sizes="340px"
              className={getScreenStyle(index, step)}
            />
          ))}
        </PhoneFrame>

        <div className="flex flex-col gap-8 @4xl:pl-10">
          <StepRail
            labels={states.map(({ title }) => title)}
            step={step}
            lineRef={lineRef}
            onSelect={scrollToStep}
          />
          <div className="grid pl-4">
            {states.map(
              ({ title, total }, index) =>
                total && (
                  <p
                    key={title}
                    className={classNames(
                      getLayerStyle(index, totalStep),
                      "flex flex-col gap-1",
                    )}
                  >
                    <span className="text-statement font-medium">
                      {total.value}
                    </span>
                    <span className="text-body-sm text-ink-muted">
                      {total.note}
                    </span>
                  </p>
                ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
