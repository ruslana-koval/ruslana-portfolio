/** Cards that appear together follow each other with this delay. */
const STAGGER_MS = 60;

/** An element counts as visible slightly above the bottom of the window. */
const VIEWPORT_MARGIN = "0px 0px -8% 0px";

/** The same curve as `--ease-calm` in globals.css, for scripted motion. */
export const EASE_CALM = "cubic-bezier(0.22, 1, 0.36, 1)";

type EnterHandlers = {
  /** Called right away, while the element is still below the window. */
  onHide: () => void;
  /** Called once, when the element scrolls into view. */
  onEnter: (delayMs: number) => void;
};

const enterHandlers = new WeakMap<Element, EnterHandlers["onEnter"]>();
let sharedObserver: IntersectionObserver | undefined;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Grid or list of a card, even when the card has a wrapper of its own. */
const findGroup = (element: Element) => {
  let group = element.parentElement;
  while (group?.childElementCount === 1) group = group.parentElement;
  return group;
};

const handleEntries = (
  entries: IntersectionObserverEntry[],
  observer: IntersectionObserver,
) => {
  const groupCounts = new Map<Element | null, number>();

  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    observer.unobserve(target);
    const group = findGroup(target);
    const position = groupCounts.get(group) ?? 0;
    groupCounts.set(group, position + 1);
    enterHandlers.get(target)?.(position * STAGGER_MS);
  });
};

/**
 * Hides an element below the window and reports when it scrolls into view.
 * Everything already on screen is left alone, so nothing flashes on load, and
 * without JavaScript the whole page stays visible.
 */
export const watchEnter = (
  element: Element,
  { onHide, onEnter }: EnterHandlers,
) => {
  const isBelowWindow =
    element.getBoundingClientRect().top >= window.innerHeight;
  if (!isBelowWindow || prefersReducedMotion()) return;

  sharedObserver ??= new IntersectionObserver(handleEntries, {
    rootMargin: VIEWPORT_MARGIN,
  });
  const observer = sharedObserver;
  onHide();
  enterHandlers.set(element, onEnter);
  observer.observe(element);
  return () => observer.unobserve(element);
};
