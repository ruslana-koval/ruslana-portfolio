/** Start and end of a matched part of a text. */
export type MatchRange = [start: number, end: number];

export type TextMatch = {
  score: number;
  ranges: MatchRange[];
  /** At least one word only matches with a typo. */
  hasTypo: boolean;
};

const WORD = /[\p{L}\p{N}]+/gu;

const SCORES = { wordStart: 100, insideWord: 60, typo: 30, firstWord: 10 };

/** Shorter parts are found in too many words, so they must start a word. */
const MIN_INSIDE_LENGTH = 3;

const getAllowedTypos = ({ length }: string) => {
  if (length < 4) return 0;
  return length < 8 ? 1 : 2;
};

const getWords = (text: string) =>
  [...text.toLowerCase().matchAll(WORD)].map(({ 0: word, index }) => ({
    word,
    index,
  }));

export const getSearchTerms = (query: string) =>
  getWords(query).map(({ word }) => word);

/** Wrong, missing, extra or swapped letters between two words. */
const countTypos = (first: string, second: string) => {
  const rows = [Array.from({ length: second.length + 1 }, (_, i) => i)];

  for (let i = 1; i <= first.length; i++) {
    rows[i] = [i];
    for (let j = 1; j <= second.length; j++) {
      const cost = first[i - 1] === second[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + cost,
      );
      const isSwapped =
        i > 1 &&
        j > 1 &&
        first[i - 1] === second[j - 2] &&
        first[i - 2] === second[j - 1];
      if (isSwapped) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }

  return rows[first.length][second.length];
};

/** Length of the start of `word` that is closest to `term`, 0 if none is. */
const findTypoLength = (term: string, word: string) => {
  const allowed = getAllowedTypos(term);
  let best = { length: 0, typos: allowed + 1 };
  if (allowed === 0) return 0;

  const longest = Math.min(word.length, term.length + allowed);
  for (let length = term.length - allowed; length <= longest; length++) {
    const typos = countTypos(term, word.slice(0, length));
    if (typos < best.typos) best = { length, typos };
  }
  return best.length;
};

/** Best place of one search term in a text. */
export const matchTerm = (term: string, text: string): TextMatch | null => {
  let best: TextMatch | null = null;

  getWords(text).forEach(({ word, index }, position) => {
    const offset = word.indexOf(term);
    const isInside = offset > 0 && term.length >= MIN_INSIDE_LENGTH;
    let score = position === 0 ? SCORES.firstWord : 0;
    let range: MatchRange;

    if (offset === 0 || isInside) {
      score += offset === 0 ? SCORES.wordStart : SCORES.insideWord;
      range = [index + offset, index + offset + term.length];
    } else {
      const length = findTypoLength(term, word);
      if (length === 0) return;
      score += SCORES.typo;
      range = [index, index + length];
    }

    if (!best || score > best.score) {
      best = { score, ranges: [range], hasTypo: offset < 0 };
    }
  });

  return best;
};
