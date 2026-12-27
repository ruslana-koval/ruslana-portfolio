import { useEffect, useState } from "react";

/** A section becomes active when its top passes this share of the viewport. */
const ACTIVATION_LINE = 0.35;

/** `CaseSection` sets it to the nav item that the section belongs to. */
const OWNER_SELECTOR = "[data-nav-section]";

const findActiveId = <Id extends string>(ids: Id[]): Id | undefined => {
  const line = window.innerHeight * ACTIVATION_LINE;
  const section = [
    ...document.querySelectorAll<HTMLElement>(OWNER_SELECTOR),
  ].findLast((element) => element.getBoundingClientRect().top <= line);
  return ids.find((id) => id === section?.dataset.navSection);
};

/**
 * Nav item of the section being read. A section without an owner belongs to the
 * one before it. The first item is active above all sections.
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
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [key]);

  return activeId;
};
