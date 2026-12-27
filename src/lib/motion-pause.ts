import { useSyncExternalStore } from "react";

/** globals.css stops the CSS animations of a page with this attribute. */
const PAUSED_ATTRIBUTE = "data-motion-paused";

const listeners = new Set<() => void>();
let loopCount = 0;
let ownToggleCount = 0;
let isPaused = false;

const notify = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const isMotionPaused = () => isPaused;

/** The choice stays while the visitor moves between pages. */
export const toggleMotion = () => {
  isPaused = !isPaused;
  document.documentElement.toggleAttribute(PAUSED_ATTRIBUTE, isPaused);
  notify();
};

/**
 * For everything that moves by itself in a loop. Shows the pause button while
 * the loop is on the page, and reports when the visitor presses it.
 */
export const registerLoop = (onPauseChange: () => void) => {
  loopCount += 1;
  const unsubscribe = subscribe(onPauseChange);
  notify();

  return () => {
    loopCount -= 1;
    unsubscribe();
    notify();
  };
};

/**
 * For a part of the page with a pause button of its own. The floating button
 * is hidden until the returned function is called.
 */
export const claimToggle = () => {
  ownToggleCount += 1;
  notify();

  return () => {
    ownToggleCount -= 1;
    notify();
  };
};

const getHasOwnToggle = () => ownToggleCount > 0;
const getHasLoops = () => loopCount > 0;
const getServerValue = () => false;

export const useMotionPause = () => ({
  hasLoops: useSyncExternalStore(subscribe, getHasLoops, getServerValue),
  hasOwnToggle: useSyncExternalStore(
    subscribe,
    getHasOwnToggle,
    getServerValue,
  ),
  isPaused: useSyncExternalStore(subscribe, isMotionPaused, getServerValue),
});
