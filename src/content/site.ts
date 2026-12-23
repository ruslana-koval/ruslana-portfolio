import type { IconName } from "@/components/ui/Icon";

const EMAIL = "ruslanakoval.main@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/ruslana-koval/";

export const PROFILE = {
  name: "Ruslana",
  fullName: "Ruslana Koval",
  role: "Product designer, Irpin",
  status: "Open to projects",
  location: "Irpin, Ukraine",
  // "Europe/Kyiv" is the newer name, but older browsers only know this one.
  timeZone: "Europe/Kiev",
  email: EMAIL,
  recommendationsUrl: `${LINKEDIN_URL}details/recommendations/`,
} as const;

export const SOCIAL = { linkedinUrl: LINKEDIN_URL } as const;

export type NavAccent = "blue" | "orange" | "red" | "green" | "indigo";

export type NavEntry = {
  label: string;
  href: string;
  icon: IconName;
  accent: NavAccent;
  isExternal?: boolean;
};

// History is in Figma but hidden for v1. Experiments replaced Journal.
export const NAV_ENTRIES: NavEntry[] = [
  { label: "Work", href: "/", icon: "nav-work", accent: "blue" },
  { label: "About", href: "/about", icon: "nav-about", accent: "orange" },
  {
    label: "Experiments",
    href: "/experiments",
    icon: "nav-experiments",
    accent: "red",
  },
  {
    label: "Contact",
    href: `mailto:${EMAIL}`,
    icon: "nav-contact",
    accent: "green",
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: "nav-linkedin",
    accent: "indigo",
    isExternal: true,
  },
];

export const RESUME = {
  title: "Resume",
  meta: "PDF · 2.7 MB",
  // TODO: add public/resume.pdf, set this to "/resume.pdf" and check the size
  // in `meta`. `null` keeps the item disabled.
  href: null as string | null,
};
