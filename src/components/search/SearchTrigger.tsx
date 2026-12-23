"use client";

import { useSyncExternalStore } from "react";
import { useOpenSearch } from "@/components/search/SearchProvider";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";

const MAC_HINT = "⌘K";
const OTHER_HINT = "Ctrl K";

const SHORTCUTS = "Meta+K Control+K /";

const subscribe = () => () => undefined;
const getHint = () =>
  /mac|iphone|ipad/i.test(navigator.userAgent) ? MAC_HINT : OTHER_HINT;
const getServerHint = () => MAC_HINT;

/** Looks like a field and opens the search. An icon on phones. */
export const SearchTrigger = () => {
  const openSearch = useOpenSearch();
  const hint = useSyncExternalStore(subscribe, getHint, getServerHint);

  return (
    <>
      <IconButton
        icon="search"
        label="Search"
        aria-haspopup="dialog"
        variant="glass"
        onClick={openSearch}
        className="md:hidden"
      />
      <button
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts={SHORTCUTS}
        onClick={openSearch}
        className="glass-rim hidden h-11 min-w-0 flex-1 cursor-text items-center gap-2 rounded-pill bg-glass bg-sheen pr-2 pl-3.5 text-left text-body text-ink-secondary shadow-glass-control backdrop-blur-control transition duration-hover ease-out hover:bg-glass-thick hover:shadow-hover md:flex lg:h-9 lg:max-w-search"
      >
        <Icon name="search" className="size-3.75" />
        <span className="min-w-0 flex-1 truncate">
          Search projects and pages
        </span>
        <kbd
          aria-hidden="true"
          className="hidden rounded-tile bg-glass-track px-1.5 py-0.5 font-sans text-caption text-ink-secondary lg:block"
        >
          {hint}
        </kbd>
      </button>
    </>
  );
};
