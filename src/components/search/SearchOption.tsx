import { useEffect, useRef } from "react";
import Image from "next/image";
import { HighlightedText } from "@/components/search/HighlightedText";
import { Icon } from "@/components/ui/Icon";
import { classNames } from "@/lib/class-names";
import type { SearchResult } from "@/lib/search-items";

type SearchOptionProps = {
  id: string;
  result: SearchResult;
  isActive: boolean;
  /** Replaces the second line, for example after copying. */
  notice?: string;
  onActivate: () => void;
  onChoose: () => void;
};

const PICTURE = "size-8 shrink-0 rounded-thumbnail";

export const SearchOption = ({
  id,
  result: { item, titleRanges, meta, metaRanges },
  isActive,
  notice,
  onActivate,
  onChoose,
}: SearchOptionProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive) ref.current?.scrollIntoView({ block: "nearest" });
  }, [isActive]);

  return (
    // The keyboard is handled by the input, which keeps the focus.
    <div
      ref={ref}
      id={id}
      role="option"
      aria-selected={isActive}
      // Not `mouseenter`: that also fires when the list scrolls by keyboard.
      onMouseMove={isActive ? undefined : onActivate}
      onClick={onChoose}
      className={classNames(
        "flex min-h-12 cursor-pointer scroll-my-2 items-center gap-3 rounded-control px-2 py-1.5 active:bg-state-pressed",
        isActive && "bg-state-pressed",
      )}
    >
      {item.thumbnail ? (
        <Image
          src={item.thumbnail}
          alt=""
          width={32}
          height={32}
          className={classNames(PICTURE, "object-cover")}
        />
      ) : (
        <span
          className={classNames(
            PICTURE,
            "flex items-center justify-center bg-glass-track",
          )}
        >
          <Icon name={item.icon} />
        </span>
      )}
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-body font-medium">
          <HighlightedText text={item.title} ranges={titleRanges} />
        </span>
        {(notice ?? meta) && (
          <span className="truncate text-body-sm text-ink-muted">
            {notice ?? <HighlightedText text={meta ?? ""} ranges={metaRanges} />}
          </span>
        )}
      </span>
    </div>
  );
};
