"use client";

import { BookingLabels } from "@/components/case/BookingLabels";
import { BookingPhone } from "@/components/case/BookingPhone";
import { StepRail } from "@/components/case/StepRail";
import type { FlowStep } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useBookingScroll } from "@/lib/use-booking-scroll";

type BookingStageProps = {
  steps: FlowStep[];
  className?: string;
};

/**
 * Live booking driven by the scroll. The stage is pinned inside a tall track,
 * and the scroll position picks the moment of the demo.
 */
export const BookingStage = ({ steps, className }: BookingStageProps) => {
  const { trackRef, lineRef, frame, scrollToStep } = useBookingScroll(
    steps.length,
  );

  return (
    <div ref={trackRef} className={classNames("relative h-[480vh]", className)}>
      {/* The top padding keeps the stage clear of the sticky header. */}
      <div className="sticky top-0 grid h-screen grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 pt-22 pb-6 @4xl:gap-16">
        <BookingLabels
          steps={steps}
          step={frame.step}
          className="items-center"
        />
        <BookingPhone
          steps={steps}
          frame={frame}
          className="h-[min(100vh-8.5rem,43rem)]"
        />
        <div className="@4xl:pl-10">
          <StepRail
            labels={steps.map(({ title }) => title)}
            step={frame.step}
            lineRef={lineRef}
            onSelect={scrollToStep}
          />
        </div>
      </div>
    </div>
  );
};
