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
};

export const PROJECTS: Project[] = [
  {
    slug: "lunaflow",
    title: "LunaFlow",
    sidebarMeta: "SaaS · EdTech, 2026",
    cardMeta: "SaaS / EdTech / 2026",
    description: "A learning platform with Luna, an AI planner.",
  },
  {
    slug: "courtspace",
    title: "CourtSpace",
    sidebarMeta: "Mobile app, 2025",
    cardMeta: "Mobile app / 2025",
    description: "Tennis court, coach and equipment booking",
  },
  {
    slug: "estateon",
    title: "Estateon",
    sidebarMeta: "SaaS, 2025",
    cardMeta: "SaaS / 2025",
    description: "Real estate management SaaS",
  },
  {
    slug: "the-coat",
    title: "The Coat",
    sidebarMeta: "E-commerce, 2025",
    cardMeta: "E-commerce / 2025",
    description: "From marketplace to masterpiece",
  },
  {
    slug: "sono",
    title: "Sono",
    sidebarMeta: "Mobile app, 2025",
    cardMeta: "Mobile app / 2025",
    description: "Mood-based music streaming",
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
