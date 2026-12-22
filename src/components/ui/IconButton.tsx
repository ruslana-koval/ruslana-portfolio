import type { ComponentPropsWithRef } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { classNames } from "@/lib/class-names";

export type IconButtonVariant = "glass" | "plain" | "primary" | "solid";

type IconButtonProps = Omit<
  ComponentPropsWithRef<"button">,
  "children" | "aria-label"
> & {
  icon: IconName;
  /** Read by screen readers, because the button has no visible text. */
  label: string;
  variant?: IconButtonVariant;
};

const VARIANTS: Record<IconButtonVariant, string> = {
  glass:
    "glass-rim bg-glass bg-sheen text-ink shadow-glass-control backdrop-blur-control hover:bg-glass-thick hover:bg-sheen-thick hover:shadow-hover active:bg-state-pressed active:bg-none active:shadow-glass-track inactive:bg-glass-track inactive:before:hidden",
  plain: "text-ink hover:bg-state-hover active:bg-state-pressed",
  primary:
    "bg-ink bg-sheen-ink text-ink-inverse shadow-button hover:bg-ink-hover hover:bg-sheen-ink-hover hover:shadow-button-hover active:bg-ink-pressed active:bg-none active:shadow-button-pressed inactive:bg-state-disabled",
  /** Over pictures and dark panels. */
  solid:
    "bg-surface/92 text-ink shadow-arrow hover:bg-surface active:bg-surface-muted",
};

/** Also used by IconLink, so links and buttons look the same. */
export const getIconButtonClasses = (
  variant: IconButtonVariant,
  className?: string,
) =>
  classNames(
    "flex size-11 shrink-0 items-center justify-center rounded-pill transition duration-hover ease-out active:duration-press motion-safe:active:scale-98 inactive:pointer-events-none inactive:bg-none inactive:text-ink-tertiary inactive:shadow-none lg:size-8",
    VARIANTS[variant],
    className,
  );

export const IconButton = ({
  icon,
  label,
  variant = "plain",
  type = "button",
  className,
  ...buttonProps
}: IconButtonProps) => (
  <button
    {...buttonProps}
    type={type}
    aria-label={label}
    className={getIconButtonClasses(variant, className)}
  >
    <Icon name={icon} />
  </button>
);
