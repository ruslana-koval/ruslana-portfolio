import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { prefersReducedMotion } from "@/lib/motion";
import {
  hideFloatingToggle,
  registerLoop,
  useMotionPause,
} from "@/lib/motion-pause";
import { useIsPhone } from "@/lib/use-is-phone";

const AUTOPLAY_MS = 4000;

/** Autoplay runs while at least this share of the carousel is on screen. */
const VISIBLE_SHARE = 0.4;

const SWIPE_THRESHOLD_PX = 40;

/** Remainder that stays positive for negative positions. */
export const wrapIndex = (position: number, count: number) =>
  ((position % count) + count) % count;

/**
 * Carousel without ends. `position` keeps growing or shrinking instead of
 * jumping back to 0, so the row always moves in the direction of the step.
 * On phones it moves only by hand.
 */
export const useLoopCarousel = (count: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<number | null>(null);
  const [position, setPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const activeIndex = wrapIndex(position, count);
  const { isPaused: isMotionPaused } = useMotionPause();
  const isPhone = useIsPhone();
  const isPaused =
    isPhone || isMotionPaused || isHovered || isFocused || !isVisible;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPhone) return registerLoop(() => undefined);

    // Nothing moves here on phones, so the pause button must not cover it.
    const element = ref.current;
    if (!element) return;
    let release: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      release?.();
      release = entry.isIntersecting ? hideFloatingToggle() : undefined;
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      release?.();
    };
  }, [isPhone]);

  // `position` restarts the wait after every manual step.
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      if (!prefersReducedMotion()) setPosition(position + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [isPaused, position]);

  const move = (steps: number) => setPosition((current) => current + steps);

  /** Takes the shorter way around the loop. */
  const goToIndex = (index: number) => {
    const forward = wrapIndex(index - activeIndex, count);
    move(forward > count / 2 ? forward - count : forward);
  };

  return {
    position,
    activeIndex,
    isPaused,
    move,
    goToIndex,
    /** For the element that holds the carousel and all its controls. */
    regionProps: {
      ref,
      onPointerEnter: (event: PointerEvent) =>
        setIsHovered(event.pointerType === "mouse"),
      onPointerLeave: () => setIsHovered(false),
      // A mouse click also leaves focus behind, which must not stop autoplay.
      onFocus: (event: FocusEvent) =>
        setIsFocused(event.target.matches(":focus-visible")),
      onBlur: () => setIsFocused(false),
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        // The first key press after a click makes that focus a keyboard one.
        setIsFocused(true);
        move(event.key === "ArrowLeft" ? -1 : 1);
      },
    },
    /** For the row of cards. It needs `touch-pan-y`. */
    swipeProps: {
      onPointerDown: ({ pointerType, clientX }: PointerEvent) => {
        swipeStartRef.current = pointerType === "mouse" ? null : clientX;
      },
      onPointerUp: ({ clientX }: PointerEvent) => {
        const start = swipeStartRef.current;
        swipeStartRef.current = null;
        if (start === null) return;
        const distance = clientX - start;
        if (Math.abs(distance) < SWIPE_THRESHOLD_PX) return;
        move(distance > 0 ? -1 : 1);
      },
      onPointerCancel: () => {
        swipeStartRef.current = null;
      },
    },
  };
};
