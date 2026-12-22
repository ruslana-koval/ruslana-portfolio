import { useEffect, useState } from "react";

/** A section becomes active when its top passes this share of the viewport. */
const ACTIVATION_LINE = 0.35;

/** Rounding tolerance when checking for the end of the page. */
const PAGE_END_TOLERANCE_PX = 2;

const findActiveId = <Id extends string>(ids: Id[]): Id | undefined => {
  const { scrollHeight } = document.documentElement;
  const isPageEnd =
    window.scrollY + window.innerHeight >= scrollHeight - PAGE_END_TOLERANCE_PX;
  // The last section may be too short to ever reach the line.
  if (isPageEnd) return ids.at(-1);

  const line = window.innerHeight * ACTIVATION_LINE;
  return ids.findLast((id) => {
    const section = document.getElementById(id);
    return section !== null && section.getBoundingClientRect().top <= line;
  });
};

/** Id of the section being read. The first one is active above all sections. */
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
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [key]);

  return activeId;
};
