import type { LoopVideoSource } from "@/content/media";

export type ProjectSlug =
  | "lunaflow"
  | "courtspace"
  | "estateon"
  | "the-coat"
  | "sono";

export type Project = {
  slug: ProjectSlug;
  title: string;
  /** Category and year: sidebar line and the tag on Home covers. */
  sidebarMeta: string;
  /** Mono line on the "See more" card: type / year. */
  cardMeta: string;
  description: string;
  /** Longer text for search results and shared links. */
  searchDescription: string;
  /** Plays on the cover. Without it the cover is a still picture. */
  coverVideo?: LoopVideoSource;
};

const CARD_VIDEOS = "/videos/cards";

/** Size of all covers in `/images/home`. */
export const COVER_SIZE = { width: 1400, height: 1075 } as const;

/** In the order of the Home page, which the sidebar and the case arrows follow. */
export const PROJECTS: Project[] = [
  {
    slug: "lunaflow",
    title: "LunaFlow",
    sidebarMeta: "SaaS · EdTech, 2026",
    cardMeta: "SaaS / EdTech / 2026",
    description: "A learning platform with Luna, an AI planner.",
    searchDescription:
      "LunaFlow case study: an online learning platform with Luna, an AI planner that helps students build a realistic study plan. From research to web and mobile UI.",
  },
  {
    slug: "courtspace",
    title: "CourtSpace",
    sidebarMeta: "Mobile app, 2025",
    cardMeta: "Mobile app / 2025",
    description: "Tennis court, coach and equipment booking",
    searchDescription:
      "CourtSpace case study: a mobile app concept for booking a tennis court, a coach and equipment in one place instead of through Telegram.",
    coverVideo: {
      src: `${CARD_VIDEOS}/courtspace.mp4`,
      poster: `${CARD_VIDEOS}/courtspace-poster.jpg`,
      screen: {
        x: 37.24,
        y: 14.59,
        width: 25.42,
        height: 73.13,
        radius: "15.5% / 7%",
      },
    },
  },
  {
    slug: "the-coat",
    title: "The Coat",
    sidebarMeta: "E-commerce, 2025",
    cardMeta: "E-commerce / 2025",
    description: "From marketplace to masterpiece",
    searchDescription:
      "The Coat case study: an unofficial redesign concept for a Ukrainian clothing store that sells complete styled looks instead of single items.",
    coverVideo: {
      src: `${CARD_VIDEOS}/the-coat.mp4`,
      poster: `${CARD_VIDEOS}/the-coat-poster.jpg`,
      screen: {
        x: 22.78,
        y: 18.68,
        width: 55.06,
        height: 47.2,
        crop: { x: 0, y: 1.12, width: 100, height: 93.91 },
      },
    },
  },
  {
    slug: "sono",
    title: "Sono",
    sidebarMeta: "Mobile app, 2025",
    cardMeta: "Mobile app / 2025",
    description: "Mood-based music streaming",
    searchDescription:
      "Sono case study: an iOS music streaming concept where the feed adapts to your mood. Visual style, UI kit and a clickable prototype.",
    coverVideo: {
      src: `${CARD_VIDEOS}/sono.mp4`,
      poster: `${CARD_VIDEOS}/sono-poster.jpg`,
    },
  },
  {
    slug: "estateon",
    title: "Estateon",
    sidebarMeta: "SaaS, 2025",
    cardMeta: "SaaS / 2025",
    description: "Real estate management SaaS",
    searchDescription:
      "Estateon case study: a SaaS concept for property management companies that keeps buildings, contracts, investors and income in one web app.",
  },
];

export const getProject = (slug: ProjectSlug): Project => {
  const project = PROJECTS.find((candidate) => candidate.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};

export const getProjectHref = ({ slug }: Project) => `/work/${slug}`;
export const getProjectThumbnail = ({ slug }: Project) =>
  `/images/${slug}/thumbnail.jpg`;
/** The same picture is on the Home and the "See more" cards. */
export const getProjectCover = ({ slug }: Project) =>
  `/images/home/${slug}-cover.jpg`;
