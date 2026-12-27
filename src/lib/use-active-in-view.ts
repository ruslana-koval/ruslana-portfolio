import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Scrolls a narrow row sideways so its active item is in the middle. Put the
 * ref on the scrolling element; the item is found by its `SlidingLens`.
 */
export const useActiveInView = <Row extends HTMLElement>(activeId: string) => {
  const rowRef = useRef<Row>(null);

  useEffect(() => {
    const row = rowRef.current;
    const item = row?.querySelector(`[data-lens="${activeId}"]`)?.parentElement;
    if (!row || !item || row.scrollWidth <= row.clientWidth) return;

    const rowBox = row.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    // Not `scrollIntoView`: that would also move the page.
    row.scrollTo({
      left:
        row.scrollLeft +
        itemBox.left + itemBox.width / 2 - (rowBox.left + rowBox.width / 2),
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  }, [activeId]);

  return rowRef;
};
