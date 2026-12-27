/*
 * How to add an experiment:
 *
 * 1. Put the file (.mp4, .jpg, .png or .webp) into `public/experiments/`.
 * 2. Add one entry to `EXPERIMENTS`. The page shows them in this order:
 *
 *    {
 *      slug: "tip-calculator",
 *      title: "Tip calculator",
 *      text: "One or two sentences about it.",
 *      tags: ["Vibe coding"],
 *      year: 2026,
 *      media: { type: "video", src: "/experiments/tip-calculator.mp4" },
 *      links: { demo: "https://…", github: "https://…" }, // optional
 *      size: "normal", // "large" = two columns, "tall" = higher picture
 *    },
 *
 * `draft: true` keeps an entry off the page. A video can also have a `poster`,
 * a picture that shows until it plays. A vertical phone clip for the opened
 * experiment goes into `secondMedia`, next to a 16:10 `media`.
 */

/** Tags of the filters. The filter value is also the `?tag=` in the URL. */
const FILTER_TAGS = {
  "vibe-coding": "Vibe coding",
  motion: "Motion",
  ui: "UI",
  work: "Work",
} as const;

type FilterTag = keyof typeof FILTER_TAGS;

export type ExperimentFilter = "all" | FilterTag;

type ExperimentTag = (typeof FILTER_TAGS)[FilterTag] | "3D";

export type ExperimentMedia = {
  type: "video" | "image";
  src: string;
  /** Only for videos. */
  poster?: string;
  /** Describes the picture to screen readers. */
  alt?: string;
  /**
   * `cover` fills the frame and crops the edges, `contain` shows everything.
   * By default the card crops and the opened experiment shows everything.
   */
  fit?: "cover" | "contain";
  /** Colour around media that does not fill the frame. */
  backdrop?: "night" | "lilac";
};

export type Experiment = {
  slug: string;
  title: string;
  text: string;
  tags: ExperimentTag[];
  year: number;
  media: ExperimentMedia;
  /** Vertical 9:16 clip next to the main media, only in the opened experiment. */
  secondMedia?: ExperimentMedia & { caption: string };
  links?: { demo?: string; github?: string };
  size: "large" | "tall" | "normal";
  draft?: boolean;
};

export const EXPERIMENTS_PAGE = {
  eyebrow: "Experiments",
  titleLines: ["Things I make", "between projects"],
  intro:
    "Prototypes and small coded tools I make while learning vibe coding.",
  filterLabel: "Filter experiments",
  empty: {
    title: "Nothing here yet",
    text: "I am still working on this one. Have a look at the rest.",
    showAllLabel: "Show all",
  },
  demoLabel: "Open demo",
  githubLabel: "View on GitHub",
  closeLabel: "Close",
};

const EXPERIMENTS: Experiment[] = [
  {
    slug: "pottery-wheel",
    title: "Pottery wheel",
    text: "A web app where you shape a clay vase with your hands in front of the webcam, pick a glaze, fire it in the kiln and put it on your shelf. Started in Figma Make, finished and deployed on Vercel.",
    tags: ["Vibe coding", "UI"],
    year: 2026,
    media: {
      type: "video",
      src: "/experiments/pottery-wheel.mp4",
      poster: "/experiments/pottery-wheel-poster.jpg",
      alt: "A clay vase on a pottery wheel changes shape as a hand moves in the webcam view.",
      fit: "cover",
    },
    secondMedia: {
      type: "video",
      src: "/experiments/pottery-wheel-hands.mp4",
      poster: "/experiments/pottery-wheel-hands-poster.jpg",
      alt: "A person raises a hand in front of a laptop to shape the vase on its screen.",
      fit: "cover",
      caption: "Hand tracking in real life",
    },
    links: { demo: "https://goncharne-kolo.vercel.app" },
    size: "large",
  },
];

export const getExperiments = (filter: ExperimentFilter) =>
  EXPERIMENTS.filter(
    ({ draft, tags }) =>
      !draft && (filter === "all" || tags.includes(FILTER_TAGS[filter])),
  );

/** One experiment leaves nothing to filter. */
export const HAS_EXPERIMENT_FILTERS = getExperiments("all").length > 1;

/** A filter without experiments stays hidden until the first one has its tag. */
export const EXPERIMENT_FILTERS: { value: ExperimentFilter; label: string }[] =
  [
    { value: "all", label: "All" },
    ...(Object.keys(FILTER_TAGS) as FilterTag[])
      .filter((value) => getExperiments(value).length > 0)
      .map((value) => ({ value, label: FILTER_TAGS[value] })),
  ];

/** Unknown, missing or empty `?tag=` values show everything. */
export const parseExperimentFilter = (tag: string | null): ExperimentFilter =>
  EXPERIMENT_FILTERS.find(({ value }) => value === tag)?.value ?? "all";
