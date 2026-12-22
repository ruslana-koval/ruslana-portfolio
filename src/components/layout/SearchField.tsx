import { Icon } from "@/components/ui/Icon";

/** TODO: visual only for now. Typing works, but nothing is searched yet. */
export const SearchField = () => (
  <label className="glass-rim flex h-11 min-w-0 flex-1 items-center gap-2 rounded-pill bg-glass bg-sheen pr-2 pl-3.5 text-ink-secondary shadow-glass-control backdrop-blur-control transition duration-hover ease-out focus-within:bg-glass-thick focus-within:bg-sheen-thick focus-within:text-ink focus-within:shadow-hover focus-within:outline-3 focus-within:outline-focus-ring hover:bg-glass-thick lg:h-9 lg:max-w-search">
    <Icon name="search" className="size-3.75" />
    <span className="sr-only">Search</span>
    <input
      type="search"
      placeholder="Search projects, pages and articles"
      className="min-w-0 flex-1 appearance-none bg-transparent text-base text-ellipsis outline-none placeholder:text-ink-secondary lg:text-body"
    />
    <kbd
      aria-hidden="true"
      className="hidden rounded-tile bg-glass-track px-1.5 py-0.5 font-sans text-caption text-ink-secondary lg:block"
    >
      ⌘K
    </kbd>
  </label>
);
