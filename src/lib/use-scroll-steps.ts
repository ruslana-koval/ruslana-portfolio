import { useCallback, useEffect, useRef, useState } from "react";

const clamp = (value: number, max: number) =>
  Math.min(Math.max(value, 0), max);

/** How far the page can scroll while the stage inside the track is pinned. */
const getPinnedDistance = (track: HTMLElement) =>
  track.offsetHeight - window.innerHeight;

/**
 * Splits the scroll through a tall track into equal steps. The page scrolls
 * natively; the hook only reads its position, so it also works backwards.
 */
export const useScrollSteps = (count: number) => {
  const trackRef = useRef<HTMLDivElement>(null);
  /** Line that grows from the first step to the last one. */
  const lineRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const track = trackRef.current;
      // The track has no height while its section shows the plain list.
      if (!track || track.offsetHeight === 0) return;

      const progress = clamp(
        -track.getBoundingClientRect().top / getPinnedDistance(track),
        1,
      );
      const position = progress * count;
      setStep(clamp(Math.floor(position), count - 1));
      // Set directly, because it changes on every frame of the scroll.
      lineRef.current?.style.setProperty(
        "transform",
        `scaleY(${clamp(position / (count - 1), 1)})`,
      );
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [count]);

  const scrollToStep = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      // The middle of the step, so a small scroll does not leave it.
      const share = (index + 0.5) / count;
      window.scrollTo({ top: trackTop + getPinnedDistance(track) * share });
    },
    [count],
  );

  return { trackRef, lineRef, step, scrollToStep };
};
