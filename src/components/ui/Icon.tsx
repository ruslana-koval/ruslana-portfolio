import { classNames } from "@/lib/class-names";

export type IconName =
  | "arrow-up-right"
  | "arrow-up-right-bold"
  | "calendar-check"
  | "chevron-left"
  | "chevron-right"
  | "close"
  | "download"
  | "file-text"
  | "heart"
  | "list"
  | "nav-about"
  | "nav-contact"
  | "nav-experiments"
  | "nav-history"
  | "nav-linkedin"
  | "nav-work"
  | "pause"
  | "play"
  | "search"
  | "sidebar";

type IconProps = {
  name: IconName;
  className?: string;
};

/**
 * Decorative icon, exported from Figma (`nav-linkedin`, `pause` and `play` are drawn to match). Used as a mask, so it takes the text
 * colour of its parent and follows hover and disabled states.
 */
export const Icon = ({ name, className = "size-4" }: IconProps) => {
  const mask = `url(/images/icons/${name}.svg) center / 100% 100% no-repeat`;

  return (
    <span
      aria-hidden="true"
      className={classNames("block shrink-0 bg-current", className)}
      style={{ mask, WebkitMask: mask }}
    />
  );
};
