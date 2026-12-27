import type { Metadata } from "next";
import { getProjectHref, type Project } from "@/content/projects";
import { PROFILE } from "@/content/site";

const SHARE_SIZE = { width: 1200, height: 630 };

const SHARE_IMAGE = {
  url: "/og-image.png",
  ...SHARE_SIZE,
  alt: "Ruslana Koval, product designer: I design digital products and interfaces that are clear, useful and good to look at.",
};

type PageMetadata = {
  /** Name of the page. The Home page has none. */
  name?: string;
  description: string;
  /** Address of the page, for the canonical link. */
  path: string;
  /** Picture of a shared link. */
  image?: typeof SHARE_IMAGE;
};

export const getPageTitle = (name?: string) =>
  name
    ? `${name} — ${PROFILE.fullName}, Product Designer`
    : `${PROFILE.fullName} — Product Designer`;

/**
 * Search and share texts of a page. Next.js does not merge `openGraph` of a
 * page with the layout, so every page needs the full set.
 */
export const getPageMetadata = ({
  name,
  description,
  path,
  image = SHARE_IMAGE,
}: PageMetadata): Metadata => {
  const title = getPageTitle(name);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: PROFILE.fullName,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
};

/** Every case has its own share picture, with the cover of the project. */
export const getCaseMetadata = (project: Project) =>
  getPageMetadata({
    name: project.title,
    description: project.searchDescription,
    path: getProjectHref(project),
    image: {
      url: `/images/${project.slug}/share-preview.jpg`,
      ...SHARE_SIZE,
      alt: `${project.title}, a case study by ${PROFILE.fullName}: ${project.description}`,
    },
  });
