import { classNames } from "@/lib/class-names";

/*
 * A pill in a paragraph outside a figure is the tag of a section (`CaseTag`),
 * so it never hides. Opacity keeps the hidden text for screen readers.
 */
const HIDDEN_AT_REST =
  "transition-[opacity,translate] duration-hover ease-out [&:is(figure_*,:not(p)>*)]:opacity-0 motion-safe:[&:is(figure_*,:not(p)>*)]:translate-y-1";

/** The media block is the figure, the card link or the direct parent. */
const SHOWN_WITH_MEDIA =
  "[&:is(figure:hover_*,figure:focus-within_*,a:focus-visible_*,:hover>*)]:opacity-100 motion-safe:[&:is(figure:hover_*,figure:focus-within_*,a:focus-visible_*,:hover>*)]:translate-y-0";

/**
 * Without hover only the text for screen readers stays. Unlike `sr-only` it
 * keeps its place in the flow, so a caption next to it does not move.
 */
const TEXT_ONLY_ON_TOUCH =
  "[@media(hover:none)]:[&:is(figure_*,:not(p)>*)]:size-px [@media(hover:none)]:[&:is(figure_*,:not(p)>*)]:overflow-hidden [@media(hover:none)]:[&:is(figure_*,:not(p)>*)]:border-0 [@media(hover:none)]:[&:is(figure_*,:not(p)>*)]:p-0 [@media(hover:none)]:[&:is(figure_*,:not(p)>*)]:whitespace-nowrap [@media(hover:none)]:[&:is(figure_*,:not(p)>*)]:[clip-path:inset(50%)]";

/** For a pill on a picture: shown while the picture is hovered or focused. */
export const MEDIA_CAPTION = classNames(
  HIDDEN_AT_REST,
  SHOWN_WITH_MEDIA,
  TEXT_ONLY_ON_TOUCH,
);
