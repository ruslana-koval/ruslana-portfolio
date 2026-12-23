import type { SearchGroup, SearchItem } from "@/content/search";
import { getSearchTerms, matchTerm, type MatchRange } from "@/lib/fuzzy-match";

export type SearchResult = {
  item: SearchItem;
  titleRanges: MatchRange[];
  /** `meta`, or the keyword that matched. */
  meta?: string;
  metaRanges: MatchRange[];
};

export type ResultGroup = { label: string; results: SearchResult[] };

type ScoredResult = SearchResult & { score: number; hasTypo: boolean };

/** Matches in the second line and in keywords count half as much. */
const META_WEIGHT = 0.5;

export const toResult = (item: SearchItem): SearchResult => ({
  item,
  titleRanges: [],
  meta: item.meta,
  metaRanges: [],
});

/** Every term has to be somewhere in the item. */
const matchItem = (item: SearchItem, terms: string[]): ScoredResult | null => {
  const result: ScoredResult = { ...toResult(item), score: 0, hasTypo: false };
  const details = [item.meta, ...(item.keywords ?? [])].filter(
    (text) => text !== undefined,
  );

  for (const term of terms) {
    const candidates = [
      { text: item.title, isTitle: true, weight: 1 },
      ...details.map((text) => ({ text, isTitle: false, weight: META_WEIGHT })),
    ].flatMap(({ text, isTitle, weight }) => {
      const match = matchTerm(term, text);
      return match
        ? [{ ...match, text, isTitle, score: match.score * weight }]
        : [];
    });
    if (candidates.length === 0) return null;

    const best = candidates.reduce((top, candidate) =>
      candidate.score > top.score ? candidate : top,
    );
    result.score += best.score;
    result.hasTypo ||= best.hasTypo;

    if (best.isTitle) {
      result.titleRanges.push(...best.ranges);
    } else if (result.meta === best.text) {
      result.metaRanges.push(...best.ranges);
    } else {
      result.meta = best.text;
      result.metaRanges = best.ranges;
    }
  }

  return result;
};

/** Best matches first, both inside the groups and between them. */
export const searchItems = (
  groups: SearchGroup[],
  query: string,
): ResultGroup[] => {
  const terms = getSearchTerms(query);
  if (terms.length === 0) return [];

  const matched = groups.map(({ label, items }) => ({
    label,
    results: items.flatMap((item) => matchItem(item, terms) ?? []),
  }));

  // Guesses only help when nothing matches as it was typed.
  const hasExact = matched.some(({ results }) =>
    results.some(({ hasTypo }) => !hasTypo),
  );

  return matched
    .map(({ label, results }) => ({
      label,
      results: results
        .filter(({ hasTypo }) => !hasExact || !hasTypo)
        .sort((first, second) => second.score - first.score),
    }))
    .filter(({ results }) => results.length > 0)
    .sort((first, second) => second.results[0].score - first.results[0].score);
};
