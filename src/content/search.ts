import type { IconName } from "@/components/ui/Icon";
import { CASE_STUDIES } from "@/content/cases";
import { getExperiments } from "@/content/experiments";
import { WORK } from "@/content/home";
import {
  getProjectHref,
  getProjectThumbnail,
  PROJECTS,
} from "@/content/projects";
import {
  CONTACT_PATH,
  NAV_ENTRIES,
  PROFILE,
  RESUME,
  SOCIAL,
} from "@/content/site";

/** What happens when an item is chosen. `href` is a page. */
export type SearchTarget =
  | { type: "link"; href: string }
  | { type: "external"; href: string }
  | { type: "download"; href: string }
  | { type: "copy"; text: string }
  /** The CV over the current page. */
  | { type: "cv" };

export type SearchItem = {
  /** Stays the same between visits, because recent items are stored by it. */
  id: string;
  title: string;
  /** Second line. It is searched too. */
  meta?: string;
  /** Searched, and shown instead of `meta` when only they match. */
  keywords?: string[];
  icon: IconName;
  /** Small picture instead of the icon. */
  thumbnail?: string;
  target: SearchTarget;
};

export type SearchGroup = {
  label: string;
  items: SearchItem[];
  /** Shown before anything is typed. */
  isSuggested?: boolean;
};

const getPages = (): SearchItem[] => [
  ...NAV_ENTRIES.filter(({ isExternal }) => !isExternal).map(
    ({ label, href, icon }): SearchItem => {
      const isHome = href === "/";
      return {
        id: `page:${label}`,
        title: isHome ? "Home" : label,
        meta: href === CONTACT_PATH ? PROFILE.email : undefined,
        keywords: isHome ? [label] : undefined,
        icon,
        target: { type: "link", href },
      };
    },
  ),
  {
    id: "page:cv",
    title: "CV",
    meta: RESUME.meta,
    keywords: ["Resume"],
    icon: "file-text",
    target: { type: "link", href: RESUME.pageHref },
  },
];

const getProjects = (): SearchItem[] =>
  PROJECTS.map((project) => {
    const study = CASE_STUDIES.find(({ slug }) => slug === project.slug);
    const work = WORK.items.find(({ slug }) => slug === project.slug);

    return {
      id: `project:${project.slug}`,
      title: project.title,
      meta: project.sidebarMeta,
      keywords: [
        project.description,
        ...(study ? [study.category] : []),
        ...WORK.filters
          .filter(({ value }) => work?.platforms.some((it) => it === value))
          .map(({ label }) => label),
      ],
      icon: "nav-work",
      thumbnail: getProjectThumbnail(project),
      target: { type: "link", href: getProjectHref(project) },
    };
  });

const getCaseSections = (): SearchItem[] =>
  PROJECTS.flatMap((project) => {
    const study = CASE_STUDIES.find(({ slug }) => slug === project.slug);

    return (study?.nav ?? []).map(({ id, label }): SearchItem => ({
      id: `section:${project.slug}:${id}`,
      title: `${project.title} → ${label}`,
      icon: "list",
      target: { type: "link", href: `${getProjectHref(project)}#${id}` },
    }));
  });

const getExperimentItems = (): SearchItem[] =>
  getExperiments("all").map(({ slug, title, text, tags, year, media }) => ({
    id: `experiment:${slug}`,
    title,
    meta: `${tags.join(" · ")}, ${year}`,
    keywords: [text],
    icon: "nav-experiments",
    thumbnail: media.type === "image" ? media.src : media.poster,
    target: { type: "link", href: `/experiments#${slug}` },
  }));

const getActions = (): SearchItem[] => [
  {
    id: "action:open-cv",
    title: "Open CV",
    keywords: ["Resume"],
    icon: "file-text",
    target: { type: "cv" },
  },
  {
    id: "action:download-cv",
    title: "Download CV",
    meta: RESUME.meta,
    keywords: ["Resume"],
    icon: "download",
    target: { type: "download", href: RESUME.href },
  },
  {
    id: "action:copy-email",
    title: "Copy email",
    meta: PROFILE.email,
    keywords: ["Contact"],
    icon: "nav-contact",
    target: { type: "copy", text: PROFILE.email },
  },
  {
    id: "action:linkedin",
    title: "Open LinkedIn",
    keywords: ["Contact"],
    icon: "nav-linkedin",
    target: { type: "external", href: SOCIAL.linkedinUrl },
  },
];

/**
 * Everything the search finds, collected from the content files. Called by the
 * root layout at build time, so the browser gets this short list and not the
 * texts of all cases. With equal matches the earlier group comes first.
 */
export const getSearchIndex = (): SearchGroup[] => [
  { label: "Pages", items: getPages(), isSuggested: true },
  { label: "Projects", items: getProjects(), isSuggested: true },
  { label: "Case sections", items: getCaseSections() },
  { label: "Experiments", items: getExperimentItems() },
  { label: "Actions", items: getActions() },
];
