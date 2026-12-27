import { useEffect, useState, type RefObject } from "react";

/** Smaller movements are a resting finger, not a change of direction. */
const MIN_MOVE_PX = 8;

/**
 * `true` after scrolling down, `false` again after scrolling up. A sticky
 * element that has not reached the top of the window yet always stays visible.
 */
export const useHideOnScroll = (stickyRef: RefObject<HTMLElement | null>) => {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Safari reports places outside the page while it bounces at the ends.
    const getScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
    };
    let last = getScroll();

    const update = () => {
      const current = getScroll();
      const top = stickyRef.current?.getBoundingClientRect().top ?? 0;
      if (top > 0) {
        setIsHidden(false);
      } else if (Math.abs(current - last) < MIN_MOVE_PX) {
        return;
      } else {
        setIsHidden(current > last);
      }
      last = current;
    };

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [stickyRef]);

  return isHidden;
};
