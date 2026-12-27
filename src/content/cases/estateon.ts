import type { CaseMedia, EstateonStudy } from "@/content/cases/types";
import { getCroppedVideo } from "@/content/media";

const IMAGES = "/images/estateon";
const VIDEOS = "/videos/estateon";

const PRODUCT_PICTURE = { width: 1398, height: 1421 } as const;

/** The dashboard recording on the laptop. Shown twice, as in Figma. */
const DASHBOARD_LAPTOP: CaseMedia = {
  src: `${IMAGES}/hero-laptop.jpg`,
  alt: "Estateon dashboard on a laptop that stands on a blue cushion: a list of properties, a photo of the selected building, its general information and contracts.",
  width: 1134,
  height: 760,
  video: {
    src: `${VIDEOS}/dashboard.mp4`,
    poster: `${VIDEOS}/dashboard-poster.jpg`,
    screen: {
      x: 18.519,
      y: 14.474,
      width: 66.402,
      height: 66.842,
      clipPath: "polygon(0.27% 0, 99.47% 0, 100% 99.9%, 0 100%)",
      crop: { x: 0.02, y: 0.48, width: 99.68, height: 99.5 },
    },
  },
};

export const ESTATEON: EstateonStudy = {
  slug: "estateon",
  category: "SaaS · PropTech",
  logo: { src: `${IMAGES}/logo.svg`, alt: "", width: 56, height: 56 },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "solution", label: "Solution" },
    { id: "design-system", label: "Design system" },
    { id: "landing", label: "Landing" },
  ],
  hero: {
    image: DASHBOARD_LAPTOP,
    deviceCenter: 51.9,
    caption: "One workspace for a property portfolio",
  },

  overview: {
    tag: "SaaS · PropTech · Web · 2025",
    title: "Estateon",
    wordmark: {
      src: `${IMAGES}/wordmark.svg`,
      alt: "",
      width: 274,
      height: 33,
    },
    paragraphs: [
      "Estateon is a SaaS concept for property management companies with large portfolios. A manager sees every building, its contracts, its investors and the income it brings in one web app, instead of collecting them from spreadsheets, shared folders and email.",
    ],
    facts: [
      { label: "Role", value: "UI & visual design · solo" },
      { label: "Year · format", value: "2025 · concept" },
      { label: "Platform", value: "Web app (desktop) and landing page" },
      { label: "Scope", value: "Design system, dashboard UI, landing page" },
    ],
  },

  brief: [
    {
      title: "Goal",
      paragraphs: [
        "Make a single property readable at a glance. A manager opens a building and immediately sees its type, investment status, total value, contracts and income by year, without switching tabs or opening a file. This project had no user research, so the decisions below come from the brief and haven't been tested with real managers.",
      ],
    },
    {
      title: "Problem",
      paragraphs: [
        "A company with a couple of hundred properties usually keeps them in Excel, shared folders and several apps. Contracts live in one place, payments in another, investor details in a third. To answer “Which buildings are for rent?” or “How much did this property earn in 2024?”, someone has to open three sources and put the numbers together by hand.",
      ],
    },
  ],

  features: [
    {
      layout: "wide",
      title: "Portfolio at a glance",
      paragraphs: [
        "Every property carries a status: active, for rent, sold, under construction or coming soon. Next to it, an income chart puts years side by side, so a drop shows up before anyone builds a report.",
      ],
      image: {
        src: `${IMAGES}/portfolio-overview.jpg`,
        alt: "Two dashboard cards: “40% Units for rent” with a line chart, and a “Rental income” bar chart from January to July.",
        width: 1242,
        height: 852,
      },
    },
    {
      layout: "bleed",
      title: "Logo",
      paragraphs: [
        "A building and an upward line: property as an asset that grows in value. The shapes are kept simple so the mark stays readable at sidebar size.",
      ],
      image: {
        src: `${IMAGES}/logo-in-dock.jpg`,
        alt: "Estateon app icon, a white mark on teal, in the dock of a laptop next to other apps.",
        width: 1432,
        height: 1056,
      },
    },
    {
      layout: "inset",
      title: "Motion",
      paragraphs: [
        "Bars and rings fill in when the screen loads. The short animation pulls attention to the numbers on a quiet, data-heavy screen.",
      ],
      image: {
        src: `${VIDEOS}/card-flow-poster.jpg`,
        alt: "“Income Over Time” card: three rings fill in for 2022, 2023 and 2024.",
        width: 429,
        height: 328,
        video: getCroppedVideo(VIDEOS, "card-flow", {
          x: 13.95,
          y: 9.92,
          width: 70.33,
          height: 78.95,
        }),
      },
    },
  ],

  solution: {
    intro: {
      title: "Solution",
      paragraphs: [
        "A light interface on a strict grid. Dense data needs calm surroundings, so colour is reserved for statuses, tags and actions, and everything else stays neutral. Property lists and contract tables keep the same column rhythm from screen to screen.",
      ],
    },
    figure: { image: DASHBOARD_LAPTOP },
  },

  interface: [
    {
      title: "Visual style",
      paragraphs: [
        "Neutral surfaces carry the data, and one brand colour, Deep Teal #006A85, marks what you can act on. A finance tool stays open for hours, so the accent had to be calm on the eye and still stand out against grey tables.",
      ],
      image: {
        src: `${IMAGES}/visual-style.jpg`,
        alt: "Interface elements in Deep Teal: buttons, a list of years with checkboxes, a selected property and the sidebar with the property list.",
        ...PRODUCT_PICTURE,
      },
      isImageFirst: true,
    },
    {
      title: "Structure",
      paragraphs: [
        "The dashboard uses a master-detail layout: the property list stays on the left and the selected building opens on the right. A manager rarely looks at one property in isolation: they move between buildings, so keeping the list on screen saves a step every time. Inside the detail panel I set the order by how often each block is needed: status and total value first, then contracts, then income over time, with change history and notes at the bottom.",
      ],
      image: {
        src: `${IMAGES}/structure.jpg`,
        alt: "Property list on the left; on the right, a map of the selected building and its contracts with an open change history.",
        ...PRODUCT_PICTURE,
      },
    },
  ],

  designSystem: {
    intro: {
      title: "Colour and type",
      paragraphs: [
        {
          label: "Colour:",
          text: "the palette is a set of semantic tokens. Neutral surfaces hold the data, Deep Teal marks actions, and each party role in the contracts table has its own tag colour: pink for equity investors, blue for lenders, grey for lead partners. Every token has a documented use and a contrast check.",
        },
        {
          label: "Type:",
          text: "one type scale covers page titles, card titles, table rows and chart labels, so a screen with hundreds of numbers still reads from top to bottom.",
        },
      ],
    },
    figure: {
      image: {
        src: `${IMAGES}/design-tokens.webp`,
        alt: "Three token tables: body text styles, tag colours and primary colours, with the use, the contrast ratio and the token name of each.",
        width: 1944,
        height: 1869,
      },
    },
  },

  landing: {
    intro: {
      title: "Landing page",
      paragraphs: [
        "The landing page explains a complex product to someone who hasn't seen the dashboard yet. It opens with one promise for brokers and developers: close deals faster without spreadsheets. Then it walks through the product: reporting for partners, rent and cash-flow tracking, the whole portfolio in one view, and a map where each building shows its ROI. Pricing grows with the portfolio, from 10 units on Starter to unlimited on Agency, so a small landlord and a fund both find a plan that fits. The page ends with a single email field instead of a long sign-up form.",
      ],
    },
    figure: {
      image: {
        src: `${VIDEOS}/real-poster.jpg`,
        alt: "Hands on a laptop with the Estateon landing page open: “Close Real Estate Deals Faster”.",
        width: 1134,
        height: 771,
        video: getCroppedVideo(VIDEOS, "real", {
          x: 8.16,
          y: 0,
          width: 82.72,
          height: 100,
        }),
      },
    },
  },

  value: [
    {
      title: "For managers",
      paragraphs: [
        "One screen per property instead of a spreadsheet, a folder and an email thread. Contract status, income and recent changes sit together, so checking a building takes one click.",
      ],
    },
    {
      title: "For the company",
      paragraphs: [
        "Contracts, income and investor data live in one place, so partner reports come from the same numbers the team already works with. Both points are hypotheses: I haven't tested them with users.",
      ],
    },
  ],

  otherProjects: {
    tag: "Other projects",
    title: "See more",
    slugs: ["courtspace", "sono", "the-coat", "lunaflow"],
  },
};
