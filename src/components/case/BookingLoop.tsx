"use client";

import { BookingLabels } from "@/components/case/BookingLabels";
import { BookingPhone } from "@/components/case/BookingPhone";
import type { FlowStep } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { useBookingAutoplay } from "@/lib/use-booking-autoplay";

type BookingLoopProps = {
  steps: FlowStep[];
  className?: string;
};

/** Live booking for phones: plays by itself while it is on screen. */
export const BookingLoop = ({ steps, className }: BookingLoopProps) => {
  const { ref, frame } = useBookingAutoplay(steps.length);
  // Each step stays for two seconds, enough to read one sentence.
  const labels = steps.map((step) => ({
    ...step,
    captions: step.captions.slice(0, 1),
  }));

  return (
    <div
      ref={ref}
      className={classNames("mx-auto flex w-56 flex-col gap-6", className)}
    >
      <BookingPhone steps={steps} frame={frame} className="w-full" />
      <BookingLabels steps={labels} step={frame.step} />
    </div>
  );
};
