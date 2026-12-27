import { PROFILE } from "@/content/site";

export const ABOUT_INTRO = {
  eyebrow: "About",
  name: PROFILE.fullName,
  bio: "I’m a product designer with a background in graphic design. I work on SaaS, web and mobile products: research, user flows, UI and design systems, with AI-assisted workflows in Figma.",
  // Figma also has "See my history", left out for now.
  contactLabel: "Get in touch",
  portrait: "/images/about/portrait.jpg",
  portraitAlt:
    "Ruslana smiling in a dark floral dress with a wide white collar, against a dark green backdrop",
};

export const SERVICES = {
  title: "What I do",
  /** Read down the first column, then down the second. */
  columns: [
    ["Product design", "UX research", "User flows & prototyping"],
    ["UI design", "Design systems & tokens", "Accessibility (WCAG)"],
  ],
};

export const SKILLS = {
  title: "Skills",
  items: [
    "Design systems",
    "Design tokens",
    "Components",
    "Auto layout",
    "Responsive UI",
    "Typography",
    "Accessibility",
    "User flows",
    "Prototyping",
    "Vector illustration",
  ],
};

export const TOOLS = {
  title: "Tools",
  items: [
    "Figma",
    "FigJam",
    "Figma Make",
    "Figma Sites",
    "Maze",
    "Notion",
    "ChatGPT",
    "Claude",
    "Adobe Firefly",
    "Photoshop",
    "Illustrator",
  ],
};

export const EDUCATION = {
  title: "Education",
  items: [
    {
      year: "2025",
      name: "UI/UX Design po-lyudsky",
      description:
        "Design systems, tokens, responsive UI and accessibility. UI for mobile apps, responsive websites, a VR interface and SaaS platforms.",
    },
    {
      year: "2024",
      name: "UI/UX Design Practicum, Andrew Mamontov",
      description:
        "Components, variables and prototyping. UI for a landing page, a dashboard and a mobile app, and moving a site to Framer.",
    },
    {
      year: "2023",
      name: "UI/UX, GoIT IT School",
      description:
        "UX research, wireframing, user flows and adaptive design. Course projects: a café website redesign, a lost-pet finder web service (team project) and a landing page.",
    },
    {
      year: "2019",
      name: "Lviv National Academy of Arts",
      description: "Fashion design",
    },
    {
      year: "2017",
      name: "Cherkasy State Business College",
      description: "Graphic design",
    },
  ],
};

export const LANGUAGES = {
  title: "Languages",
  items: [
    { name: "Ukrainian", level: "Native" },
    {
      name: "English",
      level: "Pre-intermediate speaking, intermediate reading and writing",
    },
  ],
};

/** How far back a tile rests: further tiles are more faded and blurred. */
export type PhotoDepth = "front" | "near" | "middle" | "far";

export type CloudPhoto = {
  src: string;
  /** Shown above the opened photo. */
  caption: string;
  /** What the photo shows, for screen readers. */
  alt: string;
  /** Place and size in the Figma cloud, in pixels. */
  x: number;
  y: number;
  width: number;
  height: number;
  depth: PhotoDepth;
  /** Tilt in degrees. Hover straightens it. */
  rotation: number;
  /** Visible part of a cropped photo: 0 is the top, 100 the bottom. */
  focusY?: number;
};

export const BEYOND_WORK = {
  title: "Beyond work",
  text: "I will always choose an hour-long walk over a taxi, and the mountains over the sea. I draw energy from travel and live concerts; I attend Pilates three times a week, and at home, a collection of cute mugs, a fluffy cat, and a growing stack of books for my future library await me.",
  viewerLabel: "Photo viewer",
  previousPhotoLabel: "Previous photo",
  nextPhotoLabel: "Next photo",
  closePhotoLabel: "Close",
  credit: "Photo: Ruslana Koval",
  chips: ["Mountains > sea", "Pilates", "Concerts", "Cat & books"],
};

export const CLOUD_PHOTOS: CloudPhoto[] = [
  { src: "/images/about/photo-01.jpg", caption: "My desk and the start of my home library", alt: "Home desk under wall shelves full of books", x: 96, y: 40, width: 120, height: 150, depth: "front", rotation: -3 },
  { src: "/images/about/photo-02.jpg", caption: "Tennis practice", alt: "Tennis racket and balls on a bench by the net", x: 250, y: 10, width: 110, height: 80, depth: "near", rotation: 2 },
  { src: "/images/about/photo-03.jpg", caption: "Imagine Dragons, Prague", alt: "Ruslana in a red checked shirt in front of a concert stage", x: 420, y: 0, width: 96, height: 124, depth: "middle", rotation: -2 },
  { src: "/images/about/photo-04.jpg", caption: "Pilates, three times a week", alt: "Pink yoga mat with weights, a cushion and a water bottle", x: 560, y: 30, width: 140, height: 96, depth: "front", rotation: 2, focusY: 75 },
  { src: "/images/about/photo-05.jpg", caption: "Shusha, my cat", alt: "Grey cat lying on a bed next to a bookshelf", x: 740, y: 60, width: 110, height: 140, depth: "near", rotation: 3 },
  { src: "/images/about/photo-06.jpg", caption: "Venice, 2026", alt: "Gondolas on a canal in Venice", x: 860, y: 200, width: 90, height: 70, depth: "middle", rotation: -2 },
  { src: "/images/about/photo-07.jpg", caption: "Beldibi, Türkiye", alt: "Garden with cacti and a sun umbrella below a rocky mountain", x: 34, y: 220, width: 96, height: 80, depth: "near", rotation: 2 },
  { src: "/images/about/photo-08.jpg", caption: "Florence, 2026", alt: "Ruslana in front of the Fountain of Neptune in Florence", x: 150, y: 300, width: 130, height: 170, depth: "far", rotation: -2 },
  { src: "/images/about/photo-10.jpg", caption: "Shusha, holiday edition", alt: "Grey cat in a hoodie by a Christmas tree", x: 600, y: 440, width: 100, height: 130, depth: "far", rotation: -3 },
  { src: "/images/about/photo-11.jpg", caption: "Seafood dinner in Rimini, Italy", alt: "Seafood pasta and a glass of beer on a restaurant table", x: 760, y: 330, width: 150, height: 104, depth: "front", rotation: 3, focusY: 100 },
  { src: "/images/about/photo-12.jpg", caption: "Christmas lights in Kyiv", alt: "Ruslana under the lights of a big Christmas tree at night", x: 480, y: 540, width: 120, height: 90, depth: "front", rotation: -2 },
  { src: "/images/about/photo-13.jpg", caption: "Pisa", alt: "Ruslana posing with the Leaning Tower of Pisa", x: 260, y: 560, width: 90, height: 110, depth: "near", rotation: 3 },
  { src: "/images/about/photo-14.jpg", caption: "Part of my mug collection", alt: "Handmade mugs with painted faces", x: 700, y: 560, width: 96, height: 72, depth: "middle", rotation: 2, focusY: 87 },
  { src: "/images/about/photo-15.jpg", caption: "Above the clouds, Verkhovyna, Ukraine", alt: "Clouds over forested mountains", x: 20, y: 470, width: 84, height: 110, depth: "middle", rotation: -3 },
];
