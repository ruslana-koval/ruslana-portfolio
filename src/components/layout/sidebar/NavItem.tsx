import Link from "next/link";
import { IDLE_ROW } from "@/components/ui/active-lens";
import { Icon } from "@/components/ui/Icon";
import { SlidingLens } from "@/components/ui/SlidingLens";
import type { NavAccent, NavEntry } from "@/content/site";
import { classNames } from "@/lib/class-names";

type NavItemProps = {
  entry: NavEntry;
  isActive?: boolean;
};

const ACCENTS: Record<NavAccent, string> = {
  blue: "bg-accent-blue",
  orange: "bg-accent-orange",
  purple: "bg-accent-purple",
  red: "bg-accent-red",
  green: "bg-accent-green",
  indigo: "bg-accent-indigo",
};

const ROW =
  "flex h-11 w-full items-center gap-2.5 rounded-control pr-3 pl-2.25 text-body transition duration-select ease-out motion-safe:active:scale-98 lg:h-9";

/** Place it in an `isolate` group, see `SlidingLens`. */
export const NavItem = ({ entry, isActive = false }: NavItemProps) => {
  const { label, href, icon, accent, isExternal } = entry;

  const content = (
    <>
      <span
        className={classNames(
          "flex size-5.5 shrink-0 items-center justify-center rounded-glyph text-ink-inverse",
          ACCENTS[accent],
        )}
      >
        <Icon name={icon} className="size-3.5" />
      </span>
      <span className="flex-1">{label}</span>
      {isExternal && <Icon name="arrow-up-right" />}
    </>
  );

  return (
    <span className="relative block">
      <SlidingLens
        id={href}
        isActive={isActive}
        cornerClassName="rounded-control"
      />
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={classNames(
          ROW,
          isActive ? "font-semibold" : classNames(IDLE_ROW, "font-medium"),
        )}
      >
        {content}
      </Link>
    </span>
  );
};
