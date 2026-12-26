import { useEffect, useState } from "react";

/** Always visible this close to the top of the page. */
const TOP_ZONE_PX = 80;

/** Smaller movements are a resting finger, not a change of direction. */
const MIN_MOVE_PX = 8;

/** `true` after scrolling down, `false` again after scrolling up. */
export const useHideOnScroll = () => {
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
      if (current <= TOP_ZONE_PX) {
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
  }, []);

  return isHidden;
};
