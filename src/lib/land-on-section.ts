/** The page counts as still after this long without a scroll. */
const SETTLE_MS = 120;

/** A bigger gap means that the scroll only paused on a busy page. */
const MAX_FIX_PX = 40;

/** The visitor took over the scroll. */
const TAKEOVER_EVENTS = ["wheel", "pointerdown", "keydown"] as const;

/**
 * Call on a click on an anchor link. Safari ends a long smooth scroll about
 * 10px too early, so the section stays below its place under the sticky bar.
 * This moves the page by the rest once it stops.
 */
export const landOnSection = (id: string) => {
  const section = document.getElementById(id);
  if (!section) return;
  let timer = 0;

  const stop = () => {
    window.clearTimeout(timer);
    window.removeEventListener("scroll", wait);
    TAKEOVER_EVENTS.forEach((name) => window.removeEventListener(name, stop));
  };
  const fix = () => {
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
    const rest = section.getBoundingClientRect().top - margin;
    if (Math.abs(rest) > MAX_FIX_PX) return;
    stop();
    if (Math.abs(rest) > 1) window.scrollBy({ top: rest, behavior: "smooth" });
  };
  const wait = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(fix, SETTLE_MS);
  };

  window.addEventListener("scroll", wait, { passive: true });
  TAKEOVER_EVENTS.forEach((name) =>
    window.addEventListener(name, stop, { passive: true }),
  );
};
