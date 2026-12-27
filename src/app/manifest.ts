import type { MetadataRoute } from "next";
import { PROFILE } from "@/content/site";

/** The black of the icons, so the splash screen has no visible edge. */
const BRAND_BLACK = "#000000";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.fullName} — Product Designer`,
    short_name: PROFILE.fullName,
    start_url: "/",
    display: "browser",
    background_color: BRAND_BLACK,
    theme_color: BRAND_BLACK,
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
