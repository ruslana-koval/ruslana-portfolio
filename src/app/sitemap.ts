import type { MetadataRoute } from "next";
import { getProjectHref, PROJECTS } from "@/content/projects";
import { CONTACT_PATH } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";

const PATHS = [
  "/",
  "/about",
  "/history",
  "/experiments",
  CONTACT_PATH,
  "/cv",
  ...PROJECTS.map(getProjectHref),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
