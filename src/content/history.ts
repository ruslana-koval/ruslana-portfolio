export type HistoryAccent = "blue" | "orange" | "indigo";

export type HistoryItem = {
  /** Two letters on the coloured tile. */
  initials: string;
  accent: HistoryAccent;
  title: string;
  place: string;
  description?: string;
  period: string;
};

export type HistoryList = { title: string; items: HistoryItem[] };

export const HISTORY_PAGE = {
  eyebrow: "History",
  titleLines: ["From print", "to product"],
  intro:
    "Five years of graphic design for small businesses, then product design: SaaS, EdTech and mobile products from research to a working UI kit.",
  resumeLabel: "View CV",
  contactLabel: "Get in touch",
};

// Figma also has "Recognition", which is hidden.
export const HISTORY_LISTS: HistoryList[] = [
  {
    title: "Work",
    items: [
      {
        initials: "PD",
        accent: "blue",
        title: "Product designer",
        place: "Independent projects · remote",
        description:
          "SaaS, EdTech and mobile products from research to UI kit: LunaFlow, CourtSpace, Estateon, The Coat, Sono.",
        period: "2025 to now",
      },
      {
        initials: "GD",
        accent: "orange",
        title: "Graphic designer",
        place: "FRUIT TIME · marketing team, in office",
        description:
          "Website and social media banners, product labels and packaging material research.",
        period: "2019 to 2024",
      },
    ],
  },
  {
    title: "Education",
    items: [
      {
        initials: "ED",
        accent: "indigo",
        title: "UI/UX Design",
        place: "po-lyudsky · online",
        period: "2025",
      },
      {
        initials: "ED",
        accent: "indigo",
        title: "UI/UX Design Practicum",
        place: "Andrew Mamontov · online",
        period: "2024",
      },
      {
        initials: "ED",
        accent: "indigo",
        title: "UI/UX Design",
        place: "GoIT IT School · online",
        description:
          "Team project: an Android app for finding lost pets. I worked on the UX/UI design in a Scrum team.",
        period: "2023",
      },
      {
        initials: "ED",
        accent: "indigo",
        title: "Fashion design",
        place: "Lviv National Academy of Arts",
        period: "2019",
      },
      {
        initials: "ED",
        accent: "indigo",
        title: "Graphic design",
        place: "Cherkasy State Business College",
        period: "2017",
      },
    ],
  },
];
