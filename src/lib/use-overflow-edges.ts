import { useEffect, type RefObject } from "react";

/** Rounding tolerance when checking for the ends of the row. */
const END_TOLERANCE_PX = 2;

/**
 * Sets `data-overflow-start` and `data-overflow-end` while a sideways row has
 * more items on the left and on the right.
 */
export const useOverflowEdges = (rowRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const update = () => {
      const before = row.scrollLeft;
      const after = row.scrollWidth - row.clientWidth - before;
      row.toggleAttribute("data-overflow-start", before > END_TOLERANCE_PX);
      row.toggleAttribute("data-overflow-end", after > END_TOLERANCE_PX);
    };

    // Also reports once at the start. The list grows when the font loads.
    const resize = new ResizeObserver(update);
    resize.observe(row);
    if (row.firstElementChild) resize.observe(row.firstElementChild);
    row.addEventListener("scroll", update, { passive: true });

    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [rowRef]);
};
