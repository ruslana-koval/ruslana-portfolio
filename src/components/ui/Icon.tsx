import { classNames } from "@/lib/class-names";

export type IconName =
  | "alarm"
  | "arrow-up-right"
  | "arrow-up-right-bold"
  | "calendar-check"
  | "chevron-left"
  | "chevron-right"
  | "coffee"
  | "download"
  | "file-text"
  | "flag"
  | "heart"
  | "list"
  | "nav-about"
  | "nav-contact"
  | "nav-linkedin"
  | "nav-work"
  | "party"
  | "search"
  | "settings"
  | "sidebar"
  | "sun";

type IconProps = {
  name: IconName;
  className?: string;
};

/**
 * Decorative icon, exported from Figma (`nav-linkedin` is drawn to match). Used as a mask, so it takes the text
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
