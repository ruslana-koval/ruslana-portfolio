import type { TheCoatStudy } from "@/content/cases/types";
import type { LoopVideoSource } from "@/content/media";

const IMAGES = "/images/the-coat";
const VIDEOS = "/videos/the-coat";

const getVideo = (name: string): LoopVideoSource => ({
  src: `${VIDEOS}/${name}.mp4`,
  poster: `${VIDEOS}/${name}-poster.jpg`,
});

/** The recording fills the whole picture, but only `crop` of it is visible. */
const FULL_PICTURE = { x: 0, y: 0, width: 100, height: 100 } as const;

const LAPTOP_SCREEN_RADIUS = "1.3% 1.3% 0 0 / 2% 2% 0 0";

export const THE_COAT: TheCoatStudy = {
  slug: "the-coat",
  category: "E-commerce",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "solution", label: "Solution" },
    { id: "mobile", label: "Mobile" },
    { id: "design-system", label: "Design system" },
  ],
  hero: {
    image: {
      src: `${IMAGES}/hero-laptop.jpg`,
      alt: "The Coat lookbook on a laptop that stands on a soft chair: five styled looks, the look price and the pieces of the outfit on the right.",
      width: 1134,
      height: 760,
      video: {
        ...getVideo("lookbook"),
        screen: {
          x: 22.795,
          y: 14.079,
          width: 55.071,
          height: 54.079,
          radius: LAPTOP_SCREEN_RADIUS,
          clipPath: "polygon(0.72% 0, 99.28% 0, 100% 100%, 0 99.76%)",
          crop: { x: 0, y: 1.12, width: 100, height: 93.91 },
        },
      },
    },
    caption: "Shop the whole look in one place",
  },

  overview: {
    tag: "E-commerce · Web & Mobile · 2025",
    title: "The Coat",
    wordmark: { src: `${IMAGES}/logo.svg`, alt: "", width: 392, height: 37 },
    paragraphs: [
      "The Coat is an unofficial redesign concept for the Ukrainian clothing brand the COAT by Katya Silchenko. Instead of a shelf of separate items, the store opens with styled looks you see head to toe and can buy in one click.",
    ],
    facts: [
      { label: "Role", value: "Product designer · solo" },
      { label: "Year · format", value: "2025 · concept" },
      { label: "Platform", value: "Web and mobile" },
      {
        label: "Scope",
        value:
          "Concept redesign: lookbook, catalogue, filters, responsive layout",
      },
    ],
  },

  question: { text: "“ What if an online store sold complete outfits?" },

  about: [
    {
      title: "About the project",
      paragraphs: [
        "Why does an online store show single items when people dress in outfits? This concept is an alternative to the brand's own site: I rethought how a person finds and buys clothes, moving from a single product to a complete look.",
      ],
    },
    {
      title: "Problem",
      paragraphs: [
        "Shoppers see single items on a white background and have to imagine how they go together, which slows the decision down. On the brand's site you assemble the look yourself: items from the “Complete the look” block open and go to the cart one by one.",
      ],
    },
  ],

  comparison: {
    intro: {
      tag: "Before and after",
      title: "From a single item to a complete look",
      paragraphs: [
        "On the brand's site each product stands alone: one item per page, with “Complete the look” as separate products further down. In the concept the whole look is visible from the first screen, with one price for the outfit and one button.",
      ],
    },
    cards: [
      {
        image: {
          image: {
            src: `${IMAGES}/before-product-page.jpg`,
            alt: "Product page in Ukrainian with one denim corset top: a large photo, sizes, a buy button and the description.",
            width: 1368,
            height: 960,
          },
          tag: "Diagram: a typical product page",
        },
        label: "Before · thecoat.com.ua",
        text: "One item, details and sizes. To build a look, you open every item separately.",
      },
      {
        image: {
          image: {
            src: `${IMAGES}/after-lookbook.jpg`,
            alt: "Look page: a model in a mint suit with price labels on every piece, and a list with the jacket, trousers and cardigan for $2920 in total.",
            width: 1368,
            height: 960,
          },
          tag: "Lookbook: the whole look",
        },
        label: "After · concept",
        text: "The whole look on one screen. Each piece has its own size picker, the outfit has one price and one “Add look to cart” button, and any piece can still be added on its own.",
        isAfter: true,
      },
    ],
  },

  solution: {
    text: "“ People don't buy clothes. They buy a look.",
    note: "From a “digital shelf” to styling: the look comes first, and every piece in it is one click away.",
  },

  banner: {
    image: {
      src: `${VIDEOS}/wide-banner-poster.jpg`,
      alt: "A model with long fair hair in an oversized brown knitted sweater.",
      width: 1134,
      height: 554,
      video: {
        ...getVideo("wide-banner"),
        screen: {
          ...FULL_PICTURE,
          crop: { x: 0, y: 0, width: 100, height: 86.85 },
        },
      },
    },
  },

  mobile: {
    intro: {
      tag: "Idea",
      title: "A fitting room, moved online",
      paragraphs: [
        "In a good shop, a stylist brings you a whole outfit to try on. The concept does the same online: you browse complete looks, see how the pieces work together and add the whole set to the cart at once.",
      ],
    },
    tall: {
      src: `${IMAGES}/mobile-phone-on-chair.jpg`,
      alt: "Phone on a grey armchair with the mobile lookbook: a model in a mint suit, the look price and the “Add to cart” button.",
      width: 1104,
      height: 2088,
      video: {
        ...getVideo("mobile-screen"),
        screen: {
          x: 17.941,
          y: 23.133,
          width: 66.563,
          height: 57.606,
          mask: `${IMAGES}/phone-screen-mask.svg`,
          rotation: 12.11,
          crop: { x: -18.73, y: -2.19, width: 137.88, height: 103.52 },
        },
      },
    },
    wide: {
      src: `${IMAGES}/mobile-phone-in-pocket.jpg`,
      alt: "Phone in the pocket of a striped blue shirt with the catalogue open: product cards and a filter button.",
      width: 1764,
      height: 1107,
    },
    small: [
      {
        image: {
          src: `${IMAGES}/mobile-phone-in-hands.jpg`,
          alt: "Hands hold a phone with the “Pick Your Style” filter: sizes and a colour palette.",
          width: 1764,
          height: 933,
        },
        tag: "Mobile: look, catalogue, filters",
      },
    ],
  },

  desktop: {
    intro: {
      title: "The whole collection in one window.",
      paragraphs: [
        "In the catalogue, products alternate with text cards for collections, and Sale, New and Kate’s Fav labels show what to look at first. The “Pick Your Style” filter brings sizes (standard, by height, one size and European) and the colour palette into one place.",
      ],
    },
    figure: {
      image: {
        src: `${IMAGES}/desktop-laptop.jpg`,
        alt: "Desktop version of The Coat on a laptop: the lookbook with trousers and a jacket from the selected look.",
        width: 1134,
        height: 795,
        video: {
          ...getVideo("lookbook"),
          screen: {
            x: 19.136,
            y: 14.137,
            width: 57.672,
            height: 54.591,
            radius: LAPTOP_SCREEN_RADIUS,
            clipPath: "polygon(0.88% 0, 99.28% 0, 100% 98.92%, 0 100%)",
            crop: { x: 0, y: 1.12, width: 100, height: 94.94 },
          },
        },
      },
      caption: "Desktop version",
    },
  },

  uiKit: {
    intro: {
      tag: "UI kit",
      title: "UI Kit",
      paragraphs: [
        "The UI kit is built the atomic way: small elements first, then cards, and from cards the galleries and lists that make up the screens.",
      ],
    },
    figure: {
      image: {
        src: `${VIDEOS}/interview-board-poster.jpg`,
        alt: "The Coat file in Figma: lookbook and catalogue screens side by side.",
        width: 972,
        height: 597,
        video: {
          ...getVideo("interview-board"),
          screen: {
            ...FULL_PICTURE,
            crop: { x: 26.27, y: 2.88, width: 62.13, height: 70.79 },
          },
        },
      },
    },
  },

  designSystem: {
    intro: {
      tag: "system",
      title: "A calm palette that doesn't compete with the clothes.",
      paragraphs: [
        "Neutral greys and one dusty blue accent taken from the collections. The accent appears only on action buttons and active states.",
      ],
    },
    guideline: {
      eyebrow: ["Guideline", "Signature elements"],
      typeface: {
        tag: "Typography",
        specimen: "Aa",
        weights: [
          { label: "Light", value: 300 },
          { label: "Regular", value: 400 },
          { label: "Medium", value: 500 },
          { label: "Bold", value: 700 },
          { label: "Black", value: 900 },
        ],
        size: "24px",
        name: "Mulish",
      },
      note: {
        label: "Guide line",
        text: "Mulish is a calm sans serif that works for lookbook headings and card prices alike. Colour appears only on action buttons, so photos and looks stay the main thing on screen.",
      },
      cards: {
        back: {
          src: `${VIDEOS}/ui-card-look-poster.jpg`,
          alt: "Product card: Aldo HARMONNI sandals, $1000.",
          width: 239,
          height: 311,
          video: {
            ...getVideo("ui-card-look"),
            screen: {
              ...FULL_PICTURE,
              crop: { x: 0.12, y: 6.62, width: 99.86, height: 93.38 },
            },
          },
        },
        front: {
          src: `${IMAGES}/item-card.jpg`,
          alt: "Promo card “Elegance, minimalism and embroidery.” from the Pre-Fall 2025 collection with an “Add to cart” button for $1200.",
          width: 1005,
          height: 1197,
        },
      },
      palette: {
        tag: "Palette",
        swatches: [
          { name: "Text", value: "#646566", isDark: true },
          { name: "Accent", value: "#A5B8CB", isDark: false },
          { name: "White", value: "#FFFFFF", isDark: false },
          { name: "Surface", value: "#EAEAEA", isDark: false },
          { name: "Deep blue", value: "#7190AE", isDark: false },
        ],
      },
    },
  },

  outcome: {
    solution: {
      title: "Solution",
      paragraphs: [
        "The store works like a styling service. Ready looks fill the screen, the mobile version keeps the same logic in a single column, and on any device the shopper sees how the pieces fit together and buys the whole set with one click.",
      ],
    },
    value: {
      image: {
        src: `${IMAGES}/win-win.jpg`,
        alt: "Poster with the words “WIN-WIN” over a model in a brown coat, a denim shirt and a checked tie.",
        width: 1200,
        height: 1576,
      },
      title: "Win-Win",
      paragraphs: [
        "For shoppers: a look they can picture and buy in one go, with less guessing about what goes with what.",
        "For the brand: a bigger basket per order, since one click adds the whole outfit. Both are hypotheses: the concept hasn't been tested with customers.",
      ],
    },
    closing: [
      {
        src: `${IMAGES}/sandals.jpg`,
        alt: "Brown leather sandals with thin straps on a white background.",
        width: 1200,
        height: 1576,
      },
      {
        src: `${VIDEOS}/tile-4-poster.jpg`,
        alt: "Poster with the words “THE COAT” over quilted blue trousers.",
        width: 1000,
        height: 1294,
        video: getVideo("tile-4"),
      },
    ],
  },

  otherProjects: {
    tag: "Other projects",
    title: "See more",
    slugs: ["courtspace", "sono", "estateon", "lunaflow"],
  },
};
