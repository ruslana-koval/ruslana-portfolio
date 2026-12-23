import type { Metadata } from "next";
import { PROFILE } from "@/content/site";

const SHARE_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Ruslana Koval, product designer: I design digital products and interfaces that are clear, useful and good to look at.",
};

type PageMetadata = {
  title: string;
  description: string;
  /** Address of the page, for the canonical link. */
  path: string;
};

/**
 * Search and share texts of a page. Next.js does not merge `openGraph` of a
 * page with the layout, so every page needs the full set.
 */
export const getPageMetadata = ({
  title,
  description,
  path,
}: PageMetadata): Metadata => ({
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
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SHARE_IMAGE],
  },
});
