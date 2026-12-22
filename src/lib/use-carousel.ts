import {
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { prefersReducedMotion } from "@/lib/motion";

// Below this distance a press is a click, not a drag.
const DRAG_THRESHOLD_PX = 5;
// Part of a card to drag before the row moves on to the next one.
const DRAG_COMMIT_RATIO = 0.2;
// Quiet time that counts as "stopped" in browsers without `scrollend`.
const SETTLE_DELAY_MS = 120;
// Browsers can stop a fraction of a pixel away from the target.
const ROUNDING_PX = 2;

type Direction = -1 | 1;

type Drag = { startX: number; startScroll: number; isActive: boolean };

const getScrollBehavior = (): ScrollBehavior =>
  prefersReducedMotion() ? "instant" : "smooth";

const getMaxScroll = (viewport: HTMLElement) =>
  viewport.scrollWidth - viewport.clientWidth;

/** Scroll position of every card. The last ones share the end of the row. */
const getStops = (viewport: HTMLElement) => {
  const cards = Array.from(
    viewport.querySelectorAll<HTMLElement>("[data-carousel-item]"),
  );
  const start = cards[0]?.offsetLeft ?? 0;
  const max = getMaxScroll(viewport);
  return cards.map((card) => Math.min(card.offsetLeft - start, max));
};

/** Closest stop in a direction, or `undefined` at the end of the row. */
const findStop = (stops: number[], from: number, direction: Direction) =>
  direction === 1
    ? stops.find((stop) => stop > from + ROUNDING_PX)
    : stops.findLast((stop) => stop < from - ROUNDING_PX);

/**
 * Adds arrow buttons and mouse dragging to a row that already scrolls
 * natively. The viewport must be positioned, and every card needs
 * `data-carousel-item`.
 */
export const useCarousel = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<number | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const wasDraggedRef = useRef(false);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  // CSS snapping would fight the pointer, so it is off until the row stops.
  const [isSnapPaused, setIsSnapPaused] = useState(false);

  const updateEdges = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    setCanGoPrevious(viewport.scrollLeft > ROUNDING_PX);
    setCanGoNext(viewport.scrollLeft < getMaxScroll(viewport) - ROUNDING_PX);
  };

  const settle = () => {
    const viewport = viewportRef.current;
    if (!viewport || dragRef.current?.isActive) return;
    const target = targetRef.current;
    // An earlier movement stopped, and the row is still on its way.
    if (
      target !== null &&
      Math.abs(viewport.scrollLeft - target) > ROUNDING_PX
    ) {
      return;
    }
    targetRef.current = null;
    setIsSnapPaused(false);
  };

  const onScroll = () => {
    updateEdges();
    if ("onscrollend" in window) return;
    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(settle, SETTLE_DELAY_MS);
  };

  /** The visitor scrolls on their own, so the planned stop is outdated. */
  const forgetTarget = () => {
    targetRef.current = null;
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(viewport);
    return () => {
      observer.disconnect();
      clearTimeout(settleTimerRef.current);
    };
  }, []);

  const scrollToStop = (left: number) => {
    targetRef.current = left;
    viewportRef.current?.scrollTo({ left, behavior: getScrollBehavior() });
    // Already there: no scroll event will follow.
    settle();
  };

  const move = (direction: Direction) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    // Quick clicks continue from where the row is going, not where it is now.
    const from = targetRef.current ?? viewport.scrollLeft;
    const stop = findStop(getStops(viewport), from, direction);
    if (stop !== undefined) scrollToStop(stop);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    wasDraggedRef.current = false;
    forgetTarget();
    // Touch and pen already scroll natively.
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragRef.current = {
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      isActive: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    // The button was released outside the row before the drag started.
    if (event.buttons === 0) {
      dragRef.current = null;
      return;
    }
    const distance = event.clientX - drag.startX;
    if (!drag.isActive) {
      if (Math.abs(distance) < DRAG_THRESHOLD_PX) return;
      drag.isActive = true;
      wasDraggedRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
      setIsSnapPaused(true);
    }
    event.currentTarget.scrollLeft = drag.startScroll - distance;
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.isActive) return;
    setIsDragging(false);

    const viewport = event.currentTarget;
    const { scrollLeft } = viewport;
    const stops = getStops(viewport);
    const direction: Direction = scrollLeft >= drag.startScroll ? 1 : -1;
    const commitDistance = (stops[1] ?? 0) * DRAG_COMMIT_RATIO;
    const stop = findStop(
      stops,
      scrollLeft - direction * commitDistance,
      direction,
    );
    scrollToStop(stop ?? scrollLeft);
  };

  const onClickCapture = (event: MouseEvent) => {
    // Letting go of a drag over a link must not open it.
    if (wasDraggedRef.current && event.detail > 0) event.preventDefault();
    wasDraggedRef.current = false;
  };

  return {
    canGoPrevious,
    canGoNext,
    isDragging,
    isSnapPaused,
    goToPrevious: () => move(-1),
    goToNext: () => move(1),
    viewportProps: {
      ref: viewportRef,
      onScroll,
      onScrollEnd: settle,
      onWheel: forgetTarget,
      onKeyDown: forgetTarget,
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onClickCapture,
      // Links and images have their own drag that would interrupt ours.
      onDragStart: (event: DragEvent) => event.preventDefault(),
    },
  };
};
