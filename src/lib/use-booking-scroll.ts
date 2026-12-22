import { useCallback, useEffect, useRef, useState } from "react";
import {
  FIRST_FRAME,
  getBookingFrame,
  getLineProgress,
  keepSameFrame,
} from "@/lib/booking-timeline";

/** A dot scrolls slightly past the start of its step, before the tap. */
const STEP_START_SHARE = 0.1;

const clamp = (value: number, max: number) =>
  Math.min(Math.max(value, 0), max);

/** How far the page can scroll while the stage inside the track is pinned. */
const getPinnedDistance = (track: HTMLElement) =>
  track.offsetHeight - window.innerHeight;

/**
 * Splits the scroll through a tall track into equal steps. The page scrolls
 * natively; the hook only reads its position.
 */
export const useBookingScroll = (count: number) => {
  const trackRef = useRef<HTMLDivElement>(null);
  /** Line that grows from the first step to the last one. */
  const lineRef = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState(FIRST_FRAME);

  useEffect(() => {
    let request = 0;

    const update = () => {
      request = 0;
      const track = trackRef.current;
      // The track has no height while its section shows the plain list.
      if (!track || track.offsetHeight === 0) return;

      const progress = clamp(
        -track.getBoundingClientRect().top / getPinnedDistance(track),
        1,
      );
      const position = progress * count;
      setFrame(keepSameFrame(getBookingFrame(position, count)));
      // Set directly, because it changes on every frame of the scroll.
      lineRef.current?.style.setProperty(
        "transform",
        `scaleY(${getLineProgress(position, count)})`,
      );
    };
    const scheduleUpdate = () => {
      if (request === 0) request = requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [count]);

  const scrollToStep = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const share = (index + STEP_START_SHARE) / count;
      window.scrollTo({ top: trackTop + getPinnedDistance(track) * share });
    },
    [count],
  );

  return { trackRef, lineRef, frame, scrollToStep };
};
