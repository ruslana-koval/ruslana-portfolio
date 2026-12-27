import { useEffect, useState } from "react";

/** Gap under the sticky bar at which a section counts as being read. */
const LINE_GAP_PX = 8;

/** Rounding tolerance for positions and for the end of the page. */
const TOLERANCE_PX = 2;

/** The visible part of `CaseHeaderBar`. Its box has no height on wide screens. */
const BAR_SELECTOR = "[data-case-bar] > *";

const isAtPageEnd = () => {
  const { scrollHeight } = document.documentElement;
  const isScrolled = window.scrollY > TOLERANCE_PX;
  const bottom = window.scrollY + window.innerHeight;
  return isScrolled && bottom >= scrollHeight - TOLERANCE_PX;
};

const findActiveId = <Id extends string>(ids: Id[]): Id | undefined => {
  if (isAtPageEnd()) return ids.at(-1);

  const barBottom =
    document.querySelector(BAR_SELECTOR)?.getBoundingClientRect().bottom ?? 0;
  const line = barBottom + LINE_GAP_PX + TOLERANCE_PX;
  return ids.findLast((id) => {
    const section = document.getElementById(id);
    return section !== null && section.getBoundingClientRect().top <= line;
  });
};

/**
 * Nav item of the section being read. An item owns the section with its id and
 * all sections after it, up to the section of the next item. The first item is
 * active above all sections, the last one at the end of the page.
 */
export const useActiveSection = <Id extends string>(ids: Id[]): Id => {
  const [activeId, setActiveId] = useState(ids[0]);
  const key = ids.join(" ");

  useEffect(() => {
    const sectionIds = key.split(" ") as Id[];
    let frame = 0;

    const update = () => {
      frame = 0;
      setActiveId(findActiveId(sectionIds) ?? sectionIds[0]);
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    // Sections also move without a scroll, when something above them grows.
    const pageResize = new ResizeObserver(scheduleUpdate);
    pageResize.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      pageResize.disconnect();
    };
  }, [key]);

  return activeId;
};
