import { PROFILE, SOCIAL } from "@/content/site";

/**
 * Text of the CV, the same as in the PDF (`RESUME.href`): change both together.
 * Words between ** and ** are shown in bold.
 */
export type CvLinkItem = { label: string; href: string };

export type CvJob = {
  title: string;
  period: string;
  points: string[];
};

export type CvStudy = { year: string; name: string; school: string };

export const CV = {
  name: PROFILE.fullName,
  role: "Product Designer",
  location: "Irpin, Kyiv region · open to remote",
  links: [
    { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: "linkedin.com/in/ruslana-koval", href: SOCIAL.linkedinUrl },
    {
      label: "ruslana-portfolio-psi.vercel.app",
      href: "https://ruslana-portfolio-psi.vercel.app",
    },
  ] satisfies CvLinkItem[],
  summary:
    "Product designer for **SaaS and EdTech**. **Research-led**: interviews, surveys and usability tests, then flows, UI and design systems in Figma. Background in graphic design in an in-house marketing team. I also prototype and build in code with **AI-assisted development** (Next.js, Vercel).",
  // Not in the PDF yet.
  industries:
    "**Industries:** EdTech, SaaS, e-commerce, mobile apps, music streaming",
  experience: {
    title: "Experience",
    items: [
      {
        title: "Product Designer — independent & concept projects",
        period: "2025 – now",
        points: [
          "**LunaFlow**, SaaS learning platform: interviews and a **survey of 63 students**, **6 personas** and **80+ user stories**. A Maze test of the first version (five tasks) showed where people hesitated and flagged **3 screens with 50%+ misclicks** to fix.",
          "**CourtSpace**, booking app: a first club booking took **43 min** of chat. I designed a **six-step flow** where court, coach and price are visible before paying, with payment built in.",
          "**Estateon**, SaaS for property managers: one web app for buildings, contracts and investors instead of spreadsheets; dashboards, data tables and a **token-based design system**.",
          "**The Coat** (e-commerce around complete looks) and **Sono** (iOS music app, mood-based feed).",
          "Designed and built my **portfolio site in code** (Next.js, Vercel) with AI-assisted development.",
        ],
      },
      {
        title: "Graphic Designer — FRUIT TIME, marketing team",
        period: "2019 – 2024",
        points: [
          "Designed **banners** for the company website and social media, in-house with the marketing team.",
          "Created **labels** for the company’s fruit products.",
          "Researched **packaging materials** for the product line.",
        ],
      },
    ] satisfies CvJob[],
  },
  skills: {
    title: "Skills",
    items: [
      "**Product:** user research, interviews, user stories, usability testing, user flows, prototyping",
      "**UI:** design systems, tokens, components, responsive UI, accessibility (WCAG), typography",
      "**Tools:** Figma, FigJam, Figma Make, Maze, Notion, Claude, ChatGPT, Photoshop, Illustrator, Firefly",
      "**Code:** Next.js, Vercel, AI-assisted development",
    ],
  },
  education: {
    title: "Education",
    items: [
      { year: "2025", name: "UI/UX Design", school: "po-lyudsky" },
      {
        year: "2024",
        name: "UI/UX Design Practicum",
        school: "Andrew Mamontov",
      },
      {
        year: "2023",
        name: "UI/UX Design",
        school: "GoIT IT School · team project: lost-pet finder web service",
      },
      {
        year: "2019",
        name: "Fashion Design",
        school: "Lviv National Academy of Arts",
      },
      {
        year: "2017",
        name: "Graphic Design",
        school: "Cherkasy State Business College",
      },
    ] satisfies CvStudy[],
  },
  languages: {
    title: "Languages",
    text: "**Ukrainian** — native · **English** — pre-intermediate speaking, intermediate reading and writing",
  },
};
