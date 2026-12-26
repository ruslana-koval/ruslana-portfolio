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

export const CONTACT_PATH = "/contact";

export type NavAccent =
  | "blue"
  | "orange"
  | "purple"
  | "red"
  | "green"
  | "indigo";

export type NavEntry = {
  label: string;
  href: string;
  icon: IconName;
  accent: NavAccent;
  isExternal?: boolean;
};

// Experiments replaced Journal.
export const NAV_ENTRIES: NavEntry[] = [
  { label: "Work", href: "/", icon: "nav-work", accent: "blue" },
  { label: "About", href: "/about", icon: "nav-about", accent: "orange" },
  {
    label: "History",
    href: "/history",
    icon: "nav-history",
    accent: "purple",
  },
  {
    label: "Experiments",
    href: "/experiments",
    icon: "nav-experiments",
    accent: "red",
  },
  {
    label: "Contact",
    href: CONTACT_PATH,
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
  meta: "PDF · 0.9 MB",
  /** The file. `pageHref` shows it on the site. */
  href: "/Ruslana-Koval-Product-Designer-CV.pdf",
  pageHref: "/cv",
  preview: {
    src: "/cv-preview.webp",
    alt: "CV of Ruslana Koval, product designer",
    width: 1653,
    height: 2339,
  },
  downloadLabel: "Download PDF",
  newTabLabel: "Open in new tab",
  closeLabel: "Close resume",
} as const;
