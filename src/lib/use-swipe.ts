import { useRef, type PointerEvent } from "react";

/** Shorter movements are a tap or a change of mind. */
const SWIPE_PX = 56;

/** Movement after which the finger is not tapping any more. */
const TAP_SLOP_PX = 10;

const SETTLE = "translate 200ms ease-out";

type SwipeActions = {
  onLeft: () => void;
  onRight: () => void;
  onDown: () => void;
};

/**
 * Swipes with one finger. The element of `targetRef` follows the finger along
 * one axis and settles back. Two fingers are left to the zoom of the browser.
 */
export const useSwipe = <Target extends HTMLElement>({
  onLeft,
  onRight,
  onDown,
}: SwipeActions) => {
  const targetRef = useRef<Target>(null);
  const startRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const wasSwipeRef = useRef(false);

  const place = (translate: string, transition: string) => {
    if (!targetRef.current) return;
    targetRef.current.style.transition = transition;
    targetRef.current.style.translate = translate;
  };

  const getMove = (event: PointerEvent) => {
    const start = startRef.current;
    if (!start || start.id !== event.pointerId) return null;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    return Math.abs(x) > Math.abs(y)
      ? { x, y: 0 }
      : { x: 0, y: Math.max(0, y) };
  };

  const stop = () => {
    startRef.current = null;
    place("", SETTLE);
  };

  const handlers = {
    onPointerDown: (event: PointerEvent) => {
      wasSwipeRef.current = false;
      if (event.pointerType === "mouse") return;
      if (!event.isPrimary) return stop();
      startRef.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };
    },
    onPointerMove: (event: PointerEvent) => {
      const move = getMove(event);
      if (!move) return;
      if (Math.max(Math.abs(move.x), move.y) > TAP_SLOP_PX) {
        wasSwipeRef.current = true;
      }
      place(`${move.x}px ${move.y}px`, "none");
    },
    onPointerUp: (event: PointerEvent) => {
      const move = getMove(event);
      if (!move) return;
      stop();
      if (move.x <= -SWIPE_PX) onLeft();
      else if (move.x >= SWIPE_PX) onRight();
      else if (move.y >= SWIPE_PX) onDown();
    },
    onPointerCancel: stop,
  };

  return {
    targetRef,
    /** The click that ends a swipe should not count as a tap. */
    wasSwipe: () => wasSwipeRef.current,
    handlers,
  };
};
