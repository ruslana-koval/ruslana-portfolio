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
 * - Times New Roman (The Coat, headings): not on Google Fonts
 * - Syne (CourtSpace mockups)
 */
import {
  Anton,
  JetBrains_Mono,
  Montserrat,
  Mulish,
  Oswald,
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
