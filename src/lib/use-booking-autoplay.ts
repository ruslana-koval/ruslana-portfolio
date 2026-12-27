import { useEffect, useRef, useState } from "react";
import {
  FIRST_FRAME,
  getBookingFrame,
  keepSameFrame,
} from "@/lib/booking-timeline";
import { isMotionPaused, registerLoop } from "@/lib/motion-pause";

const STEP_MS = 2200;
const TICKS_PER_STEP = 20;

/** The demo runs while at least this share of it is on screen. */
const VISIBLE_SHARE = 0.4;

/** Plays the booking in a loop while it is on screen and not paused. */
export const useBookingAutoplay = (count: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(FIRST_FRAME);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let timer = 0;
    let tick = 0;
    let isVisible = false;

    const play = () => {
      tick = (tick + 1) % (count * TICKS_PER_STEP);
      setFrame(keepSameFrame(getBookingFrame(tick / TICKS_PER_STEP, count)));
    };
    const update = () => {
      window.clearInterval(timer);
      if (isVisible && !isMotionPaused()) {
        timer = window.setInterval(play, STEP_MS / TICKS_PER_STEP);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        update();
      },
      { threshold: VISIBLE_SHARE },
    );

    observer.observe(element);
    const unregister = registerLoop(update);

    return () => {
      unregister();
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [count]);

  return { ref, frame };
};
