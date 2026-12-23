import { useLayoutEffect, useRef } from "react";
import { EASE_CALM, prefersReducedMotion } from "@/lib/motion";

const MOVE_MS = 450;
const ENTER_MS = 350;
const LEAVE_MS = 200;
const SMALL = "scale(0.96)";

type Place = {
  element: HTMLElement;
  left: number;
  top: number;
  width: number;
  height: number;
};

/** Places in the layout: a running animation does not change them. */
const readPlaces = (grid: HTMLElement) =>
  new Map<string, Place>(
    [...grid.querySelectorAll<HTMLElement>(":scope > [data-grid-item]")].map(
      (element) => [
        element.dataset.gridItem ?? "",
        {
          element,
          left: element.offsetLeft,
          top: element.offsetTop,
          width: element.offsetWidth,
          height: element.offsetHeight,
        },
      ],
    ),
  );

/** Slides an item from its old place, also when it is still on its way. */
const move = ({ element, left, top }: Place, previous: Place) => {
  const current = new DOMMatrix(getComputedStyle(element).transform);
  const x = previous.left - left + current.e;
  const y = previous.top - top + current.f;
  if (x === 0 && y === 0) return;

  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate(
    { transform: [`translate(${x}px, ${y}px)`, "none"] },
    { duration: MOVE_MS, easing: EASE_CALM },
  );
};

const enter = ({ element }: Place) =>
  element.animate(
    { opacity: [0, 1], transform: [SMALL, "none"] },
    { duration: ENTER_MS, easing: EASE_CALM },
  );

/** React has removed the item already, so a copy fades out in its place. */
const leave = (grid: HTMLElement, place: Place) => {
  const copy = place.element.cloneNode(true) as HTMLElement;
  delete copy.dataset.gridItem;
  copy.inert = true;
  Object.assign(copy.style, {
    position: "absolute",
    left: `${place.left}px`,
    top: `${place.top}px`,
    width: `${place.width}px`,
    height: `${place.height}px`,
  });
  grid.append(copy);
  copy
    .animate(
      { opacity: [1, 0], transform: ["none", SMALL] },
      { duration: LEAVE_MS, easing: "ease-in", fill: "forwards" },
    )
    .finished.finally(() => copy.remove());
};

/**
 * Animates a grid when `layoutKey` changes: items that stay slide to their new
 * place, new ones fade in, removed ones fade out. Put the ref on the grid,
 * make it `relative` and give every item a unique `data-grid-item`.
 */
export const useGridTransition = <Grid extends HTMLElement>(
  layoutKey: string,
) => {
  const gridRef = useRef<Grid>(null);
  const placesRef = useRef<Map<string, Place>>(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const previousPlaces = placesRef.current;
    const places = readPlaces(grid);
    placesRef.current = places;

    if (previousPlaces && !prefersReducedMotion()) {
      places.forEach((place, id) => {
        const previous = previousPlaces.get(id);
        if (previous) move(place, previous);
        else enter(place);
      });
      previousPlaces.forEach((place, id) => {
        if (!places.has(id)) leave(grid, place);
      });
    }

    // The window can change the layout between two filters.
    const observer = new ResizeObserver(() => {
      placesRef.current = readPlaces(grid);
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, [layoutKey]);

  return gridRef;
};
