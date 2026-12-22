import { useLayoutEffect, useRef } from "react";
import { EASE_CALM, prefersReducedMotion } from "@/lib/motion";

const SLIDE_MS = 280;

/**
 * Slides the highlight to the active item instead of letting it jump. Put the
 * ref on the group and a `SlidingLens` into every item: the new lens starts
 * from the place of the previous one.
 */
export const useSlidingLens = <Group extends HTMLElement>(activeId: string) => {
  const groupRef = useRef<Group>(null);
  const previousLensRef = useRef<Element | null>(null);

  useLayoutEffect(() => {
    const lens = groupRef.current?.querySelector(`[data-lens="${activeId}"]`);
    const previous = previousLensRef.current;
    if (!lens || lens === previous) return;
    previousLensRef.current = lens;
    if (!previous || prefersReducedMotion()) return;

    // Read before cancelling: the previous lens may still be on its way.
    const from = previous.getBoundingClientRect();
    [previous, lens].forEach((element) =>
      element.getAnimations().forEach((animation) => animation.cancel()),
    );
    const to = lens.getBoundingClientRect();
    lens.animate(
      {
        transform: [
          `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})`,
          "none",
        ],
      },
      { duration: SLIDE_MS, easing: EASE_CALM },
    );
  }, [activeId]);

  return groupRef;
};
