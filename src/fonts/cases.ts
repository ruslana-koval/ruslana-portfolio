/**
 * Fonts used only inside case studies. Import what a case needs in that case's
 * route, never in the root layout, and put its `.variable` on the case wrapper.
 *
 * `preload: false` because next/font preloads every font declared in an
 * imported module, so one case would otherwise download the fonts of all cases.
 *
 * Decision: Inter (`font-sans`) replaces these fonts from the Figma file, so
 * do not add them here:
 * - SF Pro (LunaFlow, Sono, CourtSpace): not on Google Fonts, Apple licence
 * - Syne (CourtSpace mockups)
 *
 * Times New Roman (The Coat, headings) comes from the visitor's system. Tinos
 * has the same letter widths and loads only where the system font is missing.
 */
import {
  Anton,
  JetBrains_Mono,
  Montserrat,
  Mulish,
  Oswald,
  Tinos,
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

/** The Coat, Estateon, CourtSpace */
export const mulish = Mulish({
  display: "swap",
  preload: false,
  variable: "--family-mulish",
});

/** The Coat, stands in for Times New Roman */
export const tinos = Tinos({
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--family-tinos",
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
