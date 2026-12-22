/** What the finger does on the current screen, in this order. */
export type TapPhase = "rest" | "aim" | "press" | "wait";

export type BookingFrame = {
  step: number;
  phase: TapPhase;
};

export const FIRST_FRAME: BookingFrame = { step: 0, phase: "rest" };

/** Moments inside one step, as shares of its length. */
const AIM_AT = 0.3;
const PRESS_AT = 0.6;
const WAIT_AT = 0.68;
const NEXT_SCREEN_AT = 0.85;

const getPhase = (share: number): TapPhase => {
  if (share >= WAIT_AT) return "wait";
  if (share >= PRESS_AT) return "press";
  return share >= AIM_AT ? "aim" : "rest";
};

/**
 * Turns a position (2.6 is 60% of the third step) into what is on screen. It
 * depends only on the position, so the demo also plays backwards.
 */
export const getBookingFrame = (
  position: number,
  count: number,
): BookingFrame => {
  const segment = Math.min(Math.floor(position), count - 1);
  // Nothing is pressed on the last screen.
  if (segment === count - 1) return { step: segment, phase: "rest" };

  const share = position - segment;
  return share >= NEXT_SCREEN_AT
    ? { step: segment + 1, phase: "rest" }
    : { step: segment, phase: getPhase(share) };
};

/** Share of the progress line. It reaches a dot when its screen appears. */
export const getLineProgress = (position: number, count: number) =>
  Math.min((position + 1 - NEXT_SCREEN_AT) / (count - 1), 1);

/** Keeps the old object when nothing changed, so React skips the render. */
export const keepSameFrame = (next: BookingFrame) => (current: BookingFrame) =>
  current.step === next.step && current.phase === next.phase ? current : next;
