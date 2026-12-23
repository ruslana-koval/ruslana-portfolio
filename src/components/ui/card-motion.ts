/*
 * Hover and press motion of clickable cards. They need a `group` on the link,
 * which itself stays put, so the card cannot slip away from the pointer.
 */

/**
 * Lifts the card and presses it in on click. The shadow fades in, because
 * animating it directly is slow.
 */
export const CARD_LIFT =
  "transition-transform duration-lift ease-calm before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:shadow-hover before:transition-opacity before:duration-lift group-hover:before:opacity-100 motion-safe:group-hover:-translate-y-1 motion-safe:group-active:scale-98";

/** Enlarges the cover inside a card that clips it. */
export const COVER_ZOOM =
  "transition-transform duration-lift ease-calm motion-safe:group-hover:scale-103";
