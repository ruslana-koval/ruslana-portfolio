import type { SonoStudy } from "@/content/cases/types";
import type { LoopVideoSource, Region } from "@/content/media";

const IMAGES = "/images/sono";
const VIDEOS = "/videos/sono";

const PHONE_SIZE = { width: 891, height: 1869 } as const;

/** Rounded from 23.42px in Figma. */
const ICON_SIZE = { width: 23, height: 23 } as const;

/** Video that shows only the part of its frame that is visible in Figma. */
const croppedVideo = (name: string, crop: Region): LoopVideoSource => ({
  src: `${VIDEOS}/${name}.mp4`,
  poster: `${VIDEOS}/${name}-poster.jpg`,
  screen: { x: 0, y: 0, width: 100, height: 100, crop },
});

export const SONO: SonoStudy = {
  slug: "sono",
  category: "Mobile app",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "idea", label: "Idea" },
    { id: "ui-kit", label: "UI kit" },
    { id: "value", label: "Value" },
  ],
  hero: {
    image: {
      src: `${VIDEOS}/hero-poster.jpg`,
      alt: "Sono home screen on a phone between dark rocks: mood picks, recently played and an orange player bar.",
      width: 1086,
      height: 740,
      video: {
        src: `${VIDEOS}/hero.mp4`,
        poster: `${VIDEOS}/hero-poster.jpg`,
        screen: {
          x: 0,
          y: 0,
          width: 100,
          height: 100,
          crop: { x: 0, y: 2.77, width: 100, height: 91.97 },
        },
      },
    },
    meta: [
      { label: "UI/UX", value: "Mobile app" },
      { label: "Category", value: "Music streaming" },
      { label: "Year", value: "2025" },
    ],
    title: "Music that stays",
    titleFaded: "out of the way",
    lead: "Sono is an iOS streaming concept where the feed adapts to your mood before you search. A quiet dark interface and one orange accent keep the music first.",
    notes: [
      {
        position: "left",
        title: "MAIN TASK",
        text: "Design a music app where listening starts from the first screen.",
      },
      {
        position: "top-right",
        title: "PROBLEM",
        text: "Huge libraries and cluttered menus turn finding music into work.",
      },
      {
        position: "bottom-right",
        title: "SOLUTION",
        text: "A mood-based feed, big covers and one orange accent for what plays.",
      },
    ],
  },

  overview: {
    facts: [
      { label: "Role", value: "UI designer, solo" },
      { label: "Format", value: "Learning project" },
      { label: "Platform", value: "iOS" },
      { label: "Scope", value: "Style, UI kit, prototype" },
    ],
    text: "A UI-focused learning project: from idea and visual style to a UI kit and a clickable prototype. There was no user research here, so the case shows how design decisions support one main scenario: open the app and start listening.",
  },

  problem: {
    intro: {
      tag: "01 / PROBLEM",
      title: "Too much noise,",
      titleAccent: "too little feeling.",
      paragraphs: [
        "Streaming services give people endless libraries, yet the emotional connection with music is missing. Cluttered interfaces make listeners dig through menus instead of following a mood. That left room for a simpler idea: remove the noise and put listening first.",
      ],
    },
    cards: [
      {
        title: "Endless libraries",
        text: "Millions of tracks, but nothing on the first screen feels chosen for this listener at this moment.",
      },
      {
        title: "Discovery feels like work",
        text: "Menus, tabs and lists come before the music, so finding something new takes effort.",
      },
      {
        title: "No “this is for me”",
        text: "The interface talks about the catalogue, not about the mood the listener is in.",
      },
    ],
  },

  idea: {
    intro: {
      tag: "02 / IDEA",
      title: "A feed that works",
      titleAccent: "like a personal DJ.",
      paragraphs: [
        "The feed has already adapted to your mood before you search. You open the app and land in your rhythm, so discovery feels natural, without endless scrolling. The mood comes from what you played recently: Home turns it into “Top picks for you”, so the first screen already feels like yours.",
      ],
    },
    phones: [
      {
        image: {
          src: `${IMAGES}/library-screen.webp`,
          alt: "Library screen: a list with genres, popularity, new releases, mood and charts, then recently played covers.",
          ...PHONE_SIZE,
        },
        caption: "Library: genres, moods and charts in one list",
      },
      {
        image: {
          src: `${IMAGES}/new-screen.webp`,
          alt: "New screen: a large cover with a burning match and a list of the latest songs.",
          ...PHONE_SIZE,
        },
        caption: "New: fresh releases led by big covers",
      },
      {
        image: {
          src: `${IMAGES}/radio-screen.webp`,
          alt: "Radio screen: video interviews, the latest interviews and more to explore.",
          ...PHONE_SIZE,
        },
        caption: "Radio: stations, interviews and podcasts",
      },
    ],
  },

  decisions: {
    intro: {
      tag: "03 / DECISIONS",
      title: "Every screen leads",
      titleAccent: "back to music.",
      paragraphs: [
        "Four rules held the whole prototype together. Each one removes something between the listener and the next track.",
      ],
    },
    cards: [
      {
        title: "Covers set the mood",
        text: "Big artwork carries the atmosphere, and the interface steps back.",
      },
      {
        title: "One warm accent",
        text: "Orange appears only where something plays or can be tapped.",
        hasGlow: true,
      },
      {
        title: "Play in one tap",
        text: "Home gathers mood picks and recently played, so listening starts right away.",
      },
      {
        title: "One kit for every screen",
        text: "Every prototype screen is assembled from the same UI kit.",
      },
    ],
  },

  keyScreens: {
    intro: {
      tag: "04 / KEY SCREENS",
      title: "Listening starts",
      titleAccent: "from the first screen.",
      paragraphs: [
        "Home and the player carry the main scenario. A system widget keeps the same dark look and controls playback without opening the app.",
      ],
    },
    screens: [
      {
        image: {
          src: `${IMAGES}/home-screen-poster.jpg`,
          alt: "Phone on a dark rock against an orange wall with the Home screen: top picks, recently played and the player bar.",
          width: 851,
          height: 1140,
          video: croppedVideo("home-card", {
            x: 27.71,
            y: 0,
            width: 44.58,
            height: 100,
          }),
        },
        tag: "Home: mood picks and recently played",
      },
      {
        image: {
          src: `${IMAGES}/player-screen.jpg`,
          alt: "Phone behind a dark rock with the player: album cover, orange Play and Shuffle buttons and a track list.",
          width: 956,
          height: 1280,
        },
        tag: "Player: Play and Shuffle are the only accents",
      },
    ],
  },

  uiKit: {
    intro: {
      tag: "05 / UI KIT",
      title: "One style, from icon",
      titleAccent: "to screen template.",
      paragraphs: [
        "The UI kit follows an atomic approach: small elements first, then cards, then the galleries and lists that make up the screens.",
      ],
    },
    steps: [
      {
        title: "Atoms",
        text: "Icons, buttons, status bar, header, tab bar, menu items",
      },
      {
        title: "Molecules",
        text: "Song, album, radio, podcast and playlist cards",
      },
      {
        title: "Organisms",
        text: "Galleries and lists the screens are built from",
      },
      {
        title: "Templates",
        text: "Full screens: home, new, radio, library, search, player",
      },
    ],
    board: {
      image: {
        src: `${IMAGES}/ui-kit-poster.jpg`,
        alt: "Sono UI kit in Figma: rows with atoms and molecules, organisms and templates.",
        width: 1062,
        height: 1064,
        video: croppedVideo("ui-kit", {
          x: 16.88,
          y: 0.49,
          width: 55.31,
          height: 98.54,
        }),
      },
      tag: "UI kit",
    },
    library: {
      tag: "Figma library",
      title: "The UI kit in Figma",
      text: "The library is split into atoms, molecules, organisms and templates, and every screen in the prototype is assembled from these parts.",
      hasGlow: true,
    },
  },

  bento: {
    logo: {
      src: `${IMAGES}/logo-poster.jpg`,
      alt: "",
      width: 557,
      height: 555,
      video: croppedVideo("logo", {
        x: 28.13,
        y: 8.33,
        width: 43.52,
        height: 77.08,
      }),
    },
    dock: {
      src: `${IMAGES}/app-icon-dock.jpg`,
      alt: "Sono app icon, an orange sound wave on black, in the dock of an iPhone next to other apps.",
      width: 1282,
      height: 619,
    },
    icons: {
      label: "Icons from the UI kit",
      images: [
        { src: `${IMAGES}/icon-new.svg`, alt: "New", ...ICON_SIZE },
        { src: `${IMAGES}/icon-heart.svg`, alt: "Favourite", ...ICON_SIZE },
        { src: `${IMAGES}/icon-radio.svg`, alt: "Radio", ...ICON_SIZE },
        { src: `${IMAGES}/icon-library.svg`, alt: "Library", ...ICON_SIZE },
        { src: `${IMAGES}/icon-star.svg`, alt: "Popular", ...ICON_SIZE },
        { src: `${IMAGES}/icon-sound.svg`, alt: "Sound", ...ICON_SIZE },
      ],
    },
    wallpaper: {
      src: `${IMAGES}/wallpaper-poster.jpg`,
      alt: "Orange circles that spread like a sound wave on a black background.",
      width: 1208,
      height: 597,
      video: croppedVideo("bento", {
        x: 19.74,
        y: 27.34,
        width: 60.4,
        height: 55.28,
      }),
    },
    arrow: {
      src: `${IMAGES}/arrow-tile.svg`,
      alt: "",
      width: 174,
      height: 79,
    },
  },

  colourAndType: {
    intro: {
      tag: "06 / COLOUR & TYPE",
      title: "One warm accent",
      titleAccent: "on a quiet dark background.",
      paragraphs: [
        "SF Pro in Black, Bold, Medium and Light is the iOS system font, so the app feels native. Dark surfaces hold the covers, and orange marks only what is active.",
      ],
    },
    typeface: {
      label: "Typeface",
      weights: "Black · Bold · Medium · Light",
      name: "SF Pro",
      glyphs: ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", "1234567890.,:;?! / ABCabc123…"],
    },
    swatches: [
      { name: "Background", value: "#1B1B1B", isDark: true },
      { name: "Accent", value: "#F5A026", isDark: false },
      { name: "Surface", value: "#282828", isDark: true },
      { name: "Text", value: "#FFFFFF", isDark: false },
    ],
  },

  value: {
    intro: {
      tag: "07 / VALUE",
      title: "What this design",
      titleAccent: "is meant to change.",
      paragraphs: [
        "These are hypotheses of the concept. Sono hasn’t been tested with listeners yet, so the next step is a usability test.",
      ],
    },
    cards: [
      {
        tag: "Hypothesis",
        title: "For listeners",
        text: "An “invisible” interface without friction: the design steps back and the music stays in the centre.",
      },
      {
        tag: "Hypothesis",
        title: "For the business",
        text: "Less visual noise keeps attention on listening. A frictionless routine may bring people back daily and turn casual listeners into loyal fans.",
        hasGlow: true,
      },
    ],
    nextSteps: {
      title: "NEXT STEPS",
      items: [
        {
          title: "Test the mood feed",
          text: "A usability test with 5–8 listeners: do they start listening from the first screen?",
        },
        {
          title: "Design the missing states",
          text: "Empty library, offline, loading and playback error.",
        },
        {
          title: "Widget sizes",
          text: "Small, medium and on the iOS lock screen.",
        },
      ],
    },
  },

  otherProjects: {
    tag: "Other projects",
    title: "See more",
    slugs: ["lunaflow", "courtspace", "estateon", "the-coat"],
  },
};
