import type { FlowStep } from "@/content/cases/types";
import type { BookingFrame } from "@/lib/booking-timeline";
import { classNames } from "@/lib/class-names";

type TapFingerProps = {
  steps: FlowStep[];
  frame: BookingFrame;
};

/** Below the first card, so the finger comes up from there. */
const START_POINT = { x: 60, y: 75 };

/** Middle of the pressed element, in percent of the screen. */
const getPoint = ({ image, tap }: FlowStep) => ({
  x: tap ? ((tap.x + tap.width / 2) / image.width) * 100 : 0,
  y: tap ? ((tap.y + tap.height / 2) / image.height) * 100 : 0,
});

/** Finger that moves to the next element and presses it. */
export const TapFinger = ({ steps, frame: { step, phase } }: TapFingerProps) => {
  const { tap } = steps[step];
  const isPressed = phase === "press" || phase === "wait";
  const isStart = step === 0 && phase === "rest";
  // Lifts off the Pay button, so the spinner is not covered.
  const isLifted = phase === "wait" && tap?.isLoading;
  const isVisible = tap !== undefined && !isStart && !isLifted;
  // On a new screen it first stays where it pressed the previous one.
  const pointIndex = phase === "rest" ? step - 1 : step;
  const { x, y } = isStart ? START_POINT : getPoint(steps[pointIndex]);

  return (
    // As large as the screen, so the percentages of the shift match it.
    <div
      aria-hidden="true"
      style={{ transform: `translate(${x}%, ${y}%)` }}
      className={classNames(
        "pointer-events-none absolute inset-0 transition duration-reveal ease-out",
        !isVisible && "opacity-0",
      )}
    >
      <span
        className={classNames(
          "absolute -top-5.5 -left-5.5 size-11 rounded-full border-2 border-case-accent bg-case-accent/40 transition duration-step ease-out",
          isPressed ? "scale-200 opacity-70" : "scale-50 opacity-0",
        )}
      />
      <span
        className={classNames(
          "absolute -top-5.5 -left-5.5 size-11 rounded-full bg-white/40 shadow-overlay transition-transform duration-hover ease-out",
          isPressed && "scale-85",
        )}
      />
    </div>
  );
};
