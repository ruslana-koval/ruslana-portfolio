import type { ComponentPropsWithRef } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  getIconButtonClasses,
  type IconButtonVariant,
} from "@/components/ui/IconButton";

type IconLinkProps = Omit<
  ComponentPropsWithRef<typeof Link>,
  "children" | "aria-label"
> & {
  icon: IconName;
  /** Read by screen readers, because the link has no visible text. */
  label: string;
  variant?: IconButtonVariant;
};

/** Looks like IconButton, but opens a page. */
export const IconLink = ({
  icon,
  label,
  variant = "plain",
  className,
  ...linkProps
}: IconLinkProps) => (
  <Link
    {...linkProps}
    aria-label={label}
    className={getIconButtonClasses(variant, className)}
  >
    <Icon name={icon} />
  </Link>
);
