"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, watchEnter } from "@/lib/motion";

type CountUpProps = {
  /** Text with a number, for example "46%" or "9/10". Only the first counts. */
  value: string;
};

const DURATION_MS = 700;
const FIRST_NUMBER = /\d+(?:\.(\d+))?/;

const easeOut = (time: number) => 1 - (1 - time) ** 3;

const formatAt = (value: string, progress: number) =>
  value.replace(FIRST_NUMBER, (number, decimals: string | undefined) =>
    (Number(number) * progress).toFixed(decimals?.length ?? 0),
  );

/** Counts from 0 to the value once, when it scrolls into view. */
export const CountUp = ({ value }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(1);
  const isFinal = progress === 1;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;

    const start = () => {
      if (prefersReducedMotion()) {
        setProgress(1);
        return;
      }
      const startTime = performance.now();
      const tick = (now: number) => {
        const time = Math.min(Math.max(now - startTime, 0) / DURATION_MS, 1);
        setProgress(easeOut(time));
        if (time < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const stopWatching = watchEnter(element, {
      onHide: () => setProgress(0),
      onEnter: start,
    });
    return () => {
      stopWatching?.();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden={!isFinal}>{formatAt(value, progress)}</span>
      {/* Screen readers get the real number while the visible one runs. */}
      {!isFinal && <span className="sr-only">{value}</span>}
    </span>
  );
};
