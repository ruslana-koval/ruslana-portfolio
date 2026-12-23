import type { MatchRange } from "@/lib/fuzzy-match";

type HighlightedTextProps = {
  text: string;
  ranges: MatchRange[];
};

/** Text with its matched parts marked. */
export const HighlightedText = ({ text, ranges }: HighlightedTextProps) => {
  const isMarked = (index: number) =>
    ranges.some(([start, end]) => index >= start && index < end);
  const borders = [...new Set([0, ...ranges.flat(), text.length])].sort(
    (first, second) => first - second,
  );

  return borders.slice(0, -1).map((start, index) => {
    const part = text.slice(start, borders[index + 1]);
    return isMarked(start) ? (
      <mark key={start} className="rounded-xs bg-accent-blue/20 text-ink">
        {part}
      </mark>
    ) : (
      part
    );
  });
};
