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
 * a picture that shows until it plays.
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
  links?: { demo?: string; github?: string };
  size: "large" | "tall" | "normal";
  draft?: boolean;
};

export const EXPERIMENTS_PAGE = {
  eyebrow: "Experiments",
  titleLines: ["Things I make", "between projects"],
  intro:
    "Motion, prototypes and small coded tools: what I try while learning vibe coding, plus short clips from real work.",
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

export const EXPERIMENT_FILTERS: { value: ExperimentFilter; label: string }[] =
  [
    { value: "all", label: "All" },
    ...(Object.keys(FILTER_TAGS) as FilterTag[]).map((value) => ({
      value,
      label: FILTER_TAGS[value],
    })),
  ];

const EXPERIMENTS: Experiment[] = [
  {
    slug: "lunaflow-dashboard",
    title: "LunaFlow dashboard fly-over",
    text: "A short 3D pass over the dashboard, made as a quick presentation for the case hero.",
    tags: ["Motion", "3D"],
    year: 2026,
    media: {
      type: "video",
      src: "/videos/lunaflow/hero-luna-dashboard.mp4",
      poster: "/videos/lunaflow/hero-luna-dashboard-poster.jpg",
      alt: "The camera flies over the LunaFlow dashboard on a laptop.",
      fit: "cover",
    },
    size: "large",
  },
  {
    slug: "luna-states",
    title: "Luna’s five states",
    text: "The mascot reacts to login time, progress, deadlines and breaks.",
    tags: ["Motion"],
    year: 2026,
    media: {
      type: "image",
      src: "/images/lunaflow/luna-state-morning.png",
      alt: "Luna, a girl with cat ears and headphones, writes on a tablet.",
      fit: "contain",
      backdrop: "lilac",
    },
    size: "tall",
  },
  {
    slug: "sono-logo",
    title: "Sono logo remix",
    text: "An animated take on the Sono mark.",
    tags: ["Motion"],
    year: 2025,
    media: {
      type: "video",
      src: "/videos/sono/logo.mp4",
      // The last frame: the first one is an empty orange background.
      poster: "/videos/sono/logo-poster.jpg",
      alt: "The Sono logo, an orange sound wave on a black tile, draws itself.",
      fit: "cover",
    },
    size: "normal",
  },
  {
    slug: "first-coded-experiment",
    title: "Placeholder: first coded experiment",
    text: "Replace with a demo from the vibe coding course.",
    tags: ["Vibe coding"],
    year: 2026,
    media: { type: "video", src: "/experiments/first-coded-experiment.mp4" },
    size: "normal",
    draft: true,
  },
  {
    slug: "clip-from-work",
    title: "Placeholder: clip from work",
    text: "Replace with a short clip you can show publicly.",
    tags: ["Work"],
    year: 2026,
    media: { type: "video", src: "/experiments/clip-from-work.mp4" },
    size: "normal",
    draft: true,
  },
];

/** Unknown or missing `?tag=` values show everything. */
export const parseExperimentFilter = (tag: string | null): ExperimentFilter =>
  EXPERIMENT_FILTERS.find(({ value }) => value === tag)?.value ?? "all";

export const getExperiments = (filter: ExperimentFilter) =>
  EXPERIMENTS.filter(
    ({ draft, tags }) =>
      !draft && (filter === "all" || tags.includes(FILTER_TAGS[filter])),
  );
