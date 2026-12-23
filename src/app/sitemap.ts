import type { MetadataRoute } from "next";
import { getProjectHref, PROJECTS } from "@/content/projects";
import { SITE_URL } from "@/lib/site-url";

const PATHS = [
  "/",
  "/about",
  "/experiments",
  "/cv",
  ...PROJECTS.map(getProjectHref),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
