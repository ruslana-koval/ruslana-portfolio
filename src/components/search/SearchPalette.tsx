"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { useRouter } from "next/navigation";
import { useOpenCv } from "@/components/cv/CvViewerProvider";
import { SearchOption } from "@/components/search/SearchOption";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import type { SearchGroup, SearchItem } from "@/content/search";
import { RESUME } from "@/content/site";
import { readRecentIds, saveRecentId } from "@/lib/recent-searches";
import { searchItems, toResult, type ResultGroup } from "@/lib/search-items";

/** Before typing: what was opened last, then the main pages and projects. */
const getSuggestions = (
  index: SearchGroup[],
  recentIds: string[],
): ResultGroup[] => {
  const items = index.flatMap((group) => group.items);
  const recent = recentIds.flatMap(
    (id) => items.find((item) => item.id === id) ?? [],
  );

  return [
    { label: "Recent", results: recent.map(toResult) },
    ...index
      .filter(({ isSuggested }) => isSuggested)
      .map((group) => ({
        label: group.label,
        results: group.items
          .filter((item) => !recent.includes(item))
          .map(toResult),
      })),
  ].filter(({ results }) => results.length > 0);
};

/** Follows a link that the router does not handle. */
const clickLink = (href: string, attributes: Partial<HTMLAnchorElement>) =>
  Object.assign(document.createElement("a"), { href, ...attributes }).click();

type SearchPaletteProps = {
  index: SearchGroup[];
  onClose: () => void;
};

/**
 * Search over the page, full screen on phones. The input is a combobox: it
 * keeps the focus, and `aria-activedescendant` points at the chosen option. A
 * native modal dialog handles Escape, the focus and the inert page behind it.
 */
export const SearchPalette = ({ index, onClose }: SearchPaletteProps) => {
  const router = useRouter();
  const openCv = useOpenCv();
  const baseId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentIds] = useState(readRecentIds);
  const [notice, setNotice] = useState<{ id: string; text: string }>();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const isEmpty = query.trim() === "";
  const groups = isEmpty
    ? getSuggestions(index, recentIds)
    : searchItems(index, query);
  const results = groups.flatMap((group) => group.results);
  const listId = `${baseId}-list`;
  const getOptionId = (item: SearchItem) => `${baseId}-${item.id}`;

  const close = () => dialogRef.current?.close();

  const choose = async ({ id, target }: SearchItem) => {
    saveRecentId(id);

    if (target.type === "copy") {
      // Stays open, so the answer can be seen.
      const text = await navigator.clipboard.writeText(target.text).then(
        () => "Copied to clipboard",
        () => `Could not copy. The email is ${target.text}`,
      );
      setNotice({ id, text });
      return;
    }

    close();
    if (target.type === "cv") {
      if (openCv) openCv();
      else router.push(RESUME.pageHref);
    } else if (target.type === "download") {
      clickLink(target.href, { download: "" });
    } else if (target.type === "external") {
      clickLink(target.href, { target: "_blank", rel: "noopener noreferrer" });
    } else if (target.href.startsWith("/")) {
      router.push(target.href);
    } else {
      clickLink(target.href, {});
    }
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
    setNotice(undefined);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || results.length === 0) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((activeIndex + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(results[activeIndex].item);
    }
  };

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search"
      onClose={onClose}
      onClick={closeOnBackdrop}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink opacity-100 transition duration-select ease-calm backdrop:bg-glass-caption backdrop:backdrop-blur-control open:flex md:mx-auto md:mt-[12dvh] md:h-fit md:max-w-xl md:rounded-panel md:shadow-window starting:open:opacity-0 motion-safe:starting:open:-translate-y-4"
    >
      <div className="glass-rim flex min-h-0 w-full flex-col bg-window md:rounded-panel md:bg-glass-thick md:bg-sheen-thick md:backdrop-blur-glass md:not-supports-backdrop-filter:bg-window">
        <div className="flex items-center gap-2.5 border-b border-glass-edge py-2 pr-2.5 pl-4.5">
          <Icon name="search" className="size-4" />
          <input
            type="text"
            role="combobox"
            aria-label="Search projects and pages"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              results.length > 0
                ? getOptionId(results[activeIndex].item)
                : undefined
            }
            placeholder="Search projects and pages"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-secondary"
          />
          <IconButton icon="close" label="Close search" onClick={close} />
        </div>
        <p role="status" className="sr-only">
          {notice?.text ??
            (isEmpty ? "" : `${results.length} results`)}
        </p>
        <div
          id={listId}
          role="listbox"
          aria-label="Results"
          hidden={results.length === 0}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-2.5 md:max-h-[min(30rem,60dvh)]"
        >
          {groups.map(({ label, results: groupResults }) => (
            <div
              key={label}
              role="group"
              aria-labelledby={`${baseId}-${label}`}
            >
              <p
                id={`${baseId}-${label}`}
                className="px-2 pt-3.5 pb-1.5 text-label text-ink-muted"
              >
                {label}
              </p>
              {groupResults.map((result) => {
                const { item } = result;
                return (
                  <SearchOption
                    key={item.id}
                    id={getOptionId(item)}
                    result={result}
                    isActive={result === results[activeIndex]}
                    notice={notice?.id === item.id ? notice.text : undefined}
                    onActivate={() => setActiveIndex(results.indexOf(result))}
                    onChoose={() => choose(item)}
                  />
                );
              })}
            </div>
          ))}
        </div>
        {results.length === 0 && (
          <div className="flex flex-col items-center gap-1 px-5 pt-6 pb-12 text-center max-md:flex-1">
            <p className="text-card-title">No results</p>
            <p className="text-body text-ink-muted">
              Try a project name, or a word like “SaaS” or “mobile”.
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
};
