import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** The server cannot know the setting, so it assumes no motion. */
export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => true);
