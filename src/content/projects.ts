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
  /** Mono line on the "See more" card. */
  cardMeta: string;
  description: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "lunaflow",
    title: "LunaFlow",
    sidebarMeta: "SaaS · EdTech, 2026",
    cardMeta: "SaaS · EdTech · ’26",
    description: "A learning platform with Luna, an AI planner.",
  },
  {
    slug: "courtspace",
    title: "CourtSpace",
    sidebarMeta: "Mobile app, 2025",
    cardMeta: "Mobile app · ’25",
    description: "Tennis court, coach and equipment booking.",
  },
  {
    slug: "estateon",
    title: "Estateon",
    sidebarMeta: "SaaS, 2025",
    cardMeta: "SaaS · ’25",
    description: "A platform for real estate investors and managers.",
  },
  {
    slug: "the-coat",
    title: "The Coat",
    sidebarMeta: "E-commerce, 2025",
    cardMeta: "E-commerce · ’25",
    description: "A clothing marketplace turned into a styling consultation.",
  },
  {
    slug: "sono",
    title: "Sono",
    sidebarMeta: "Mobile app, 2025",
    cardMeta: "Mobile app · ’25",
    description: "Music streaming that picks music to match your mood.",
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
export const getProjectCover = ({ slug }: Project) =>
  `/images/${slug}/cover.jpg`;
