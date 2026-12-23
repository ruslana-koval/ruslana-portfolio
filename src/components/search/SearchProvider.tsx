"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SearchPalette } from "@/components/search/SearchPalette";
import type { SearchGroup } from "@/content/search";
import { useSearchShortcut } from "@/lib/use-search-shortcut";

const OpenSearchContext = createContext<() => void>(() => undefined);

export const useOpenSearch = () => useContext(OpenSearchContext);

type SearchProviderProps = {
  index: SearchGroup[];
  children: ReactNode;
};

/** Holds the search palette and its keyboard shortcuts. */
export const SearchProvider = ({ index, children }: SearchProviderProps) => {
  const pathname = usePathname();
  // The page it was opened on: going back in the browser also closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const openSearch = () => setOpenedOn(pathname);

  useSearchShortcut(openSearch);

  return (
    <OpenSearchContext value={openSearch}>
      {children}
      {openedOn === pathname && (
        <SearchPalette index={index} onClose={() => setOpenedOn(null)} />
      )}
    </OpenSearchContext>
  );
};
