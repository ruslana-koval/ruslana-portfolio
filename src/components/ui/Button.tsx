import type { ComponentPropsWithRef } from "react";
import Link from "next/link";
import { classNames } from "@/lib/class-names";

type ButtonVariant = "primary" | "secondary";

type SharedProps = {
  variant?: ButtonVariant;
};

type ButtonAsButton = SharedProps &
  ComponentPropsWithRef<"button"> & { href?: undefined };

type ButtonAsLink = SharedProps &
  ComponentPropsWithRef<typeof Link> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const BASE =
  "inline-flex items-center justify-center rounded-pill px-4 py-2.75 text-button whitespace-nowrap transition duration-hover ease-out active:duration-press motion-safe:active:scale-98 max-lg:min-h-11 inactive:pointer-events-none inactive:text-ink-tertiary inactive:shadow-none inactive:bg-none";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-ink bg-sheen-ink text-ink-inverse shadow-button hover:bg-ink-hover hover:bg-sheen-ink-hover hover:shadow-button-hover active:bg-ink-pressed active:bg-none active:shadow-button-pressed inactive:bg-state-disabled",
  secondary:
    "glass-rim bg-glass bg-sheen text-ink shadow-glass-control backdrop-blur-control hover:bg-glass-thick hover:bg-sheen-thick hover:shadow-hover active:bg-state-pressed active:bg-none active:shadow-glass-track inactive:bg-glass-track inactive:before:bg-none inactive:before:bg-glass-edge",
};

/** Also used by links with their own behaviour, so they look the same. */
export const getButtonClasses = (variant: ButtonVariant, className?: string) =>
  classNames(BASE, VARIANTS[variant], className);

/** Renders a link when `href` is set, otherwise a button. */
export const Button = ({
  variant = "primary",
  className,
  ...props
}: ButtonProps) => {
  const classes = getButtonClasses(variant, className);

  if (props.href !== undefined) {
    return <Link {...props} className={classes} />;
  }

  return <button type="button" {...props} className={classes} />;
};
