/**
 * Fonts used only inside case studies. Import what a case needs in that case's
 * route, never in the root layout, and put its `.variable` on the case wrapper.
 *
 * `preload: false` because next/font preloads every font declared in an
 * imported module, so one case would otherwise download the fonts of all cases.
 *
 * TODO(fonts): SF Pro (LunaFlow, Sono, CourtSpace) is not on Google Fonts.
 *   Check whether Apple's licence covers web use before adding any file. If it
 *   does, load it with next/font/local; if not, export those mockups as images
 *   or agree a substitute. Do not swap in a lookalike without approval.
 * TODO(fonts): Times New Roman (The Coat, headings) is not on Google Fonts.
 *   Decide: rely on the visitor's installed copy, license a web font, or
 *   approve a substitute.
 */
import {
  Anton,
  JetBrains_Mono,
  Montserrat,
  Mulish,
  Oswald,
  Syne,
} from "next/font/google";

/** Sono */
export const anton = Anton({
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--family-anton",
});

/** CourtSpace */
export const oswald = Oswald({
  display: "swap",
  preload: false,
  variable: "--family-oswald",
});

/** CourtSpace */
export const syne = Syne({
  display: "swap",
  preload: false,
  variable: "--family-syne",
});

/** The Coat, Estateon, CourtSpace */
export const mulish = Mulish({
  display: "swap",
  preload: false,
  variable: "--family-mulish",
});

/** Estateon */
export const montserrat = Montserrat({
  display: "swap",
  preload: false,
  variable: "--family-montserrat",
});

/** All cases (labels and "Other projects") */
export const jetbrainsMono = JetBrains_Mono({
  display: "swap",
  preload: false,
  variable: "--family-jetbrains-mono",
});
