import type { CourtSpaceStudy } from "@/content/cases/types";

const IMAGES = "/images/courtspace";
const VIDEOS = "/videos/courtspace";

/** Size of every app screen in the booking flow. The phone is separate. */
const FLOW_SCREEN = { width: 740, height: 1594 } as const;
/** Size of the phone pictures in the key decision. */
const COURT_SCREEN = { width: 870, height: 1812 } as const;
/** Size of the phone pictures in the system states. */
const STATE_SCREEN = { width: 866, height: 1773 } as const;

export const COURTSPACE: CourtSpaceStudy = {
  slug: "courtspace",
  category: "SportsTech · Mobile",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "research", label: "Research" },
    { id: "solution", label: "Solution" },
    { id: "results", label: "Next step" },
  ],
  hero: {
    image: {
      src: `${IMAGES}/hero-court.jpg`,
      alt: "",
      width: 2268,
      height: 1520,
    },
    caption: "Coach, court and time, visible before you book",
    poster: {
      wordmark: "COURTSPACE",
      device: {
        src: `${IMAGES}/hero-phone.webp`,
        alt: "CourtSpace on a phone: profile of the coach Andrii Melnyk with a photo, level, languages and rating.",
        width: 1097,
        height: 1168,
      },
      title: "See your court\nbefore you book it.",
      meta: "Mobile app · iOS",
    },
  },

  overview: {
    tag: "SportsTech · mobile · 2025",
    title: "CourtSpace",
    wordmark: { src: `${IMAGES}/logo.svg`, alt: "", width: 287, height: 39 },
    paragraphs: [
      "A mobile app concept for booking a tennis court, a coach and equipment. The problem comes from my own experience: at the club I go to, all of this is booked through Telegram.",
    ],
    facts: [
      { label: "Role", value: "Product design · solo" },
      { label: "Year · format", value: "2025 · concept" },
      { label: "Platform", value: "Mobile app (iOS)" },
      {
        label: "Scope",
        value:
          "26 screens: research, user flow, booking with online payment, system states, component library, prototype",
      },
    ],
  },

  statement: {
    background: {
      src: `${IMAGES}/intro-clay-court.jpg`,
      alt: "",
      width: 1024,
      height: 1024,
    },
    logo: { src: `${IMAGES}/logo-white.svg`, alt: "", width: 201, height: 27 },
    parts: [
      { text: "CourtSpace", tone: "accent" },
      { text: " is an app where players see " },
      { text: "their court", tone: "accent" },
      { text: " and " },
      {
        image: {
          src: `${IMAGES}/intro-clay-court.jpg`,
          alt: "",
          width: 1024,
          height: 1024,
        },
      },
      { text: " coach", tone: "accent" },
      { text: " before they book." },
    ],
  },

  story: {
    tag: "Where the idea came from",
    text: "My tennis partner and I play regularly, and everything with the club (court, coach, rackets) went through Telegram. The more we played, the more we missed the specifics: which court we were booking, what the coach looked like, whether the time we wanted was free.",
    title: ["SEE YOUR", "COURT IN ADVANCE"],
    image: {
      src: `${IMAGES}/story-phone-in-hand.jpg`,
      alt: "A player by the court holds a phone with the “Choose a court” screen.",
      width: 1128,
      height: 1474,
    },
  },

  research: {
    tag: "Audit of real chats with the club",
    quote: [
      [{ text: "“To book" }],
      [
        { text: "one court, " },
        {
          image: {
            src: `${IMAGES}/quote-balls.jpg`,
            alt: "",
            width: 480,
            height: 360,
          },
        },
        { text: " it took" },
      ],
      [{ text: "43 minutes and 10 messages", tone: "faded" }],
      [{ text: "in the club chat.”" }],
    ],
    chats: {
      images: [
        {
          src: `${IMAGES}/chat-first-booking-blurred.jpg`,
          alt: "Telegram chat in Ukrainian, club name blurred: the client asks about free courts, time, equipment and the court number, and sends a receipt.",
          width: 1089,
          height: 949,
        },
        {
          src: `${IMAGES}/chat-second-booking-blurred.jpg`,
          alt: "Second Telegram chat in Ukrainian, club name blurred: agreeing on a later time, equipment and the court number, then a receipt.",
          width: 1089,
          height: 949,
        },
      ],
      source: "Chat with the club,",
      date: "Telegram · 22.08 and 21.09.2025",
    },
    method: {
      tag: "How I researched it",
      text: "I broke two real chats with the club into steps and counted where time was lost: 21 messages across two bookings. Each booking through the chat splits into six stages, and at every stage the client has to ask again.",
    },
    stages: {
      label: "Six stages of one booking",
      items: [
        {
          title: "Finding a time",
          text: "The schedule isn't visible, so you guess a free slot from the replies.",
        },
        {
          title: "Day and surface",
          text: "There are options, but you can't pick one yourself.",
        },
        {
          title: "Details",
          text: "Time, court, equipment, split: all by hand, every time.",
        },
        {
          title: "Price",
          text: "You add up the total yourself: court + racket + balls.",
        },
        {
          title: "Payment",
          text: "A card transfer from the chat plus a receipt. There's no “paid” status.",
        },
        { title: "Court number", text: "Nobody tells you until you ask." },
      ],
    },
    stats: [
      {
        value: "43 min",
        caption: "first booking, from first to last message, pauses on both sides included",
      },
      { value: "9 min", caption: "second booking, even with a quick admin" },
      { value: "3–4", caption: "back-and-forths just to find a free slot" },
      {
        value: "0",
        caption: "payment confirmations; the client sends the receipt",
      },
    ],
    market: {
      tag: "What already exists",
      title: "Clubs don't offer",
      titleAccent: "online booking",
      paragraphs: [
        "I looked at the websites of three Kyiv clubs (Racket Sports Park, Kort Podol, Meridian Court) and the Instagram of the club I go to. None of them has an app or online booking: courts are booked by phone or in a messenger. So I compared CourtSpace with how people book now, which is the chat.",
      ],
    },
  },

  mosaic: {
    title: ["A COACH", "WITH A FACE."],
    tall: {
      src: `${IMAGES}/tile-player.jpg`,
      alt: "A smiling tennis player with a racket on her shoulder and two balls in her hand stands at the net.",
      width: 2400,
      height: 1600,
    },
    wide: {
      src: `${VIDEOS}/tile-accent-poster.jpg`,
      alt: "CourtSpace home screen on a phone: search, list and map buttons, and a club card with its address and price per hour.",
      width: 1600,
      height: 908,
      video: {
        src: `${VIDEOS}/tile-accent.mp4`,
        poster: `${VIDEOS}/tile-accent-poster.jpg`,
      },
    },
    small: [
      {
        narrowLayout: "video",
        image: {
          src: `${IMAGES}/tile-logo-3d-poster.jpg`,
          alt: "CourtSpace logo in 3D with a tennis ball instead of the “o”.",
          width: 810,
          height: 942,
          video: {
            src: `${VIDEOS}/logo-3d.mp4`,
            poster: `${VIDEOS}/logo-3d-poster.jpg`,
            // The wide recording keeps its width in the tall tile.
            screen: {
              x: 0,
              y: 24.59,
              width: 100,
              height: 50.31,
              crop: { x: 1.4, y: 0, width: 97.87, height: 100 },
            },
          },
        },
      },
      {
        narrowLayout: "portrait",
        image: {
          src: `${IMAGES}/tile-coach.jpg`,
          alt: "A coach in a light polo shirt holds a racket on the court.",
          width: 807,
          height: 942,
        },
      },
    ],
  },

  showcase: {
    // The phone on the rope fills 90% of the width.
    phoneRatio: "10 / 19",
    image: {
      src: `${IMAGES}/saved-clubs-poster.jpg`,
      alt: "A phone hangs on an orange rope and shows the Saved screen with four tennis clubs.",
      width: 2268,
      height: 1742,
      video: {
        src: `${VIDEOS}/screen-flow-a.mp4`,
        poster: `${VIDEOS}/screen-flow-a-poster.jpg`,
        screen: {
          x: 0,
          y: 0,
          width: 100,
          height: 100,
          crop: { x: 1.38, y: 0, width: 90.57, height: 92.65 },
        },
      },
    },
  },

  solution: {
    intro: {
      tag: "Problems → solutions",
      title: "Every feature",
      titleAccent: "answers a problem",
      paragraphs: [
        "I tied every decision to a specific problem from the chats. Features that didn't answer any of them were left out of the MVP.",
      ],
    },
    table: {
      caption: "Problems from the chats and the screens that solve them",
      columns: {
        problem: "Problem",
        solution: "What I designed",
        screen: "Screen",
      },
      rows: [
        {
          problem: "You don't know which court you'll play on",
          solution:
            "Club court map: number, surface, row and condition of every court",
          screen: "Choose a court",
        },
        {
          problem: "The coach is just a name in the chat",
          solution:
            "Coach cards and profile: photo, level, languages, free hours",
          screen: "Coaches, Coach profile",
        },
        {
          problem: "Equipment in a separate message",
          solution:
            "Equipment and coach are part of one booking, with the price itemised",
          screen: "Club detail, Summary",
        },
        {
          problem: "You don't know if the time is free",
          solution:
            "Taken slots are visible right away; if a slot gets taken, two alternatives without losing your choices",
          screen: "Club detail, Slot taken",
        },
        {
          problem: "Details get lost in the chat",
          solution:
            "Confirmation with a “how to get there” hint and a “Send to players” button",
          screen: "Confirmed, Booking details",
        },
        {
          problem: "Payment is a transfer and a receipt in the chat",
          solution:
            "In-app payment: itemised total, “Paid” status shown in the booking",
          screen: "Payment, Booking details",
        },
      ],
    },
  },

  club: {
    intro: {
      tag: "The other side of the product",
      title: "What the",
      titleAccent: "club gets",
      paragraphs: [
        "Without the club the app is empty: the admin adds the courts, schedule and prices. So I thought through every decision from the admin's side too. These are hypotheses; a club dashboard is outside the MVP.",
      ],
    },
    cards: [
      {
        title: "Less messaging",
        text: "Players see the schedule and prices themselves, so nobody has to ask the admin “is a court free?”",
      },
      {
        title: "Payments don't get lost",
        text: "A “Paid” status instead of receipts in the chat and manual checks.",
      },
      {
        title: "Set up once",
        text: "The club adds its court map, photos and prices once. After that, bookings go through without the admin.",
      },
    ],
  },

  priorities: {
    intro: {
      tag: "Priorities",
      title: "What didn't make",
      titleAccent: "the MVP",
      paragraphs: [
        "I kept only what removes the back-and-forth with the club. I put three features aside on purpose.",
      ],
    },
    cards: [
      {
        title: "Split payment",
        text: "It needs accounts for every player and refund logic. First it's worth checking whether people pay in the app at all.",
      },
      {
        title: "Coach reviews",
        text: "Reviews work when there are many of them. At launch, a photo, level and languages say more about a coach than two or three reviews.",
      },
      {
        title: "Club dashboard",
        text: "A separate product for the admin. For the MVP it's enough for the club to add its courts, prices and schedule once.",
      },
    ],
  },

  keyDecision: {
    intro: {
      tag: "Key decision · see your court",
      title: "From a map",
      titleAccent: "to court photos",
      paragraphs: [
        "The product's main promise is knowing where you'll play before you pay. v2 added a court map; v3 added photos of each court and what actually makes the courts different.",
      ],
    },
    phones: [
      {
        label: "v2 · map",
        image: {
          src: `${IMAGES}/court-map-v2.webp`,
          alt: "“Choose a court” as a map: six courts in two rows, Court 3 selected, one booked and two outside the filter.",
          ...COURT_SCREEN,
        },
        caption:
          "Court number, surface, row and condition. Works for any club, even without photos.",
      },
      {
        label: "v3 · photo of each court",
        image: {
          src: `${IMAGES}/court-photos-v3.webp`,
          alt: "“Choose a court” as photo cards with chips for shade, entrance and floodlights; Court 2 is selected.",
          ...COURT_SCREEN,
        },
        caption:
          "A photo answers “which court is better for me”. Chips show the real differences: shade, lighting, distance from the entrance.",
      },
      {
        label: "v3 · court gallery",
        image: {
          src: `${IMAGES}/court-gallery-v3.webp`,
          alt: "Gallery of Court 2: a large photo, four thumbnails, details of the court and a “Select Court 2” button.",
          ...COURT_SCREEN,
        },
        caption:
          "Tapping a photo opens the gallery. You can pick the court right from there.",
      },
    ],
    takeaway: {
      tag: "Takeaway",
      text: "The map answered “which court is free”. Photos answer “which court is best for me”. If a club hasn't provided photos, the card shows the map with a “No photos yet” label, so the product still works.",
    },
  },

  flow: {
    intro: {
      tag: "Flow · from club to payment",
      title: "Six steps",
      titleAccent: "with payment built in",
      paragraphs: [
        "Price and choices are visible at every step. Payment is the last step of the same booking, so money no longer goes through the chat.",
      ],
    },
    steps: [
      {
        title: "Club",
        number: "01",
        captions: ["Price per hour, surfaces and free days at a glance."],
        image: {
          src: `${IMAGES}/booking-club.webp`,
          alt: "Home screen with search and club cards.",
          ...FLOW_SCREEN,
        },
        // The card of Dynamo Tennis Club.
        tap: { x: 27, y: 418, width: 685, height: 562, shape: "card" },
      },
      {
        title: "Date and players",
        number: "02",
        captions: ["Taken times are crossed out, so free slots stand out."],
        image: {
          src: `${IMAGES}/booking-date.webp`,
          alt: "Club screen: court type, date and time slots.",
          ...FLOW_SCREEN,
        },
        // The 18:00 slot.
        tap: { x: 500, y: 1306, width: 214, height: 71, shape: "chip" },
      },
      {
        title: "Coach",
        number: "03",
        captions: ["Photo, level, languages and free hours of every coach."],
        image: {
          src: `${IMAGES}/booking-coach.webp`,
          alt: "List of coaches with level, languages and price per hour.",
          ...FLOW_SCREEN,
        },
        // The card of Andrii Melnyk, the coach in the summary.
        tap: { x: 28, y: 471, width: 684, height: 217, shape: "card" },
      },
      {
        title: "Court",
        number: "04",
        captions: ["Photo or map: number, surface and row of every court."],
        image: {
          src: `${IMAGES}/booking-court.webp`,
          alt: "“Choose a court” screen with photos of the courts.",
          ...FLOW_SCREEN,
        },
        // “Continue”: the court is already selected.
        tap: { x: 215, y: 1434, width: 497, height: 92, shape: "button" },
      },
      {
        title: "Summary",
        number: "05",
        captions: ["Court, coach and equipment as separate lines with prices."],
        image: {
          src: `${IMAGES}/booking-summary.webp`,
          alt: "Booking summary with the price of every item and the total.",
          ...FLOW_SCREEN,
        },
        // “Confirm booking”.
        tap: { x: 28, y: 1435, width: 684, height: 91, shape: "button" },
      },
      {
        title: "Payment",
        captions: [
          "The total is itemised: court, coach, rackets, balls. Same as in the booking summary.",
          "Apple Pay by default, card as a backup. One button, with the amount right on it.",
          "Cancellation terms are visible before paying, next to the button. After payment the booking gets a “Paid” status, so no receipt in the chat is needed.",
        ],
        image: {
          src: `${IMAGES}/booking-payment.webp`,
          alt: "Payment screen: itemised total, Apple Pay selected, a card as the second option and a “Pay ₴1,680” button.",
          ...FLOW_SCREEN,
        },
        // “Pay ₴1,680”.
        tap: { x: 202, y: 1428, width: 497, height: 91, shape: "button", isLoading: true },
      },
      {
        title: "Done",
        number: "06",
        captions: ["Court number, time and a “Send to players” button."],
        image: {
          src: `${IMAGES}/booking-done.webp`,
          alt: "Confirmation “Court 3 is yours” with the date, time and address.",
          ...FLOW_SCREEN,
        },
      },
    ],
  },

  iteration: {
    intro: {
      tag: "Iteration",
      title: "What I changed",
      titleAccent: "after the first version",
      paragraphs: [
        "The first version looked tidy but didn't answer the main question: which court am I booking? I went through the flow as an ordinary player and reworked three things: a court map replaced the list of clubs, the summary became lines with prices, and taken times are now crossed out.",
      ],
    },
    figure: {
      image: {
        src: `${IMAGES}/home-scroll-poster.jpg`,
        alt: "A phone with the CourtSpace home screen stands on an orange clay court next to a racket and a ball.",
        width: 1924,
        height: 1812,
        video: {
          src: `${VIDEOS}/before-after.mp4`,
          poster: `${VIDEOS}/before-after-poster.jpg`,
          screen: {
            x: 36.11,
            y: 18.72,
            width: 27.38,
            height: 64.42,
            radius: "15.5% / 7%",
          },
        },
      },
    },
  },

  systemStates: {
    intro: {
      tag: "Key decision · system states",
      title: "When something",
      titleAccent: "goes wrong",
      paragraphs: [
        "A slot can be taken while someone is choosing. Instead of an error, they get the two nearest alternatives, and their choice of players, coach and equipment is kept. Nobody has to start over, so the booking doesn't break off at this step.",
        "Cancellation asks for confirmation and shows the terms; the safe “Keep booking” action is highlighted, the destructive one isn't. Offline, the app explains what happened and still lets you open the booking.",
      ],
    },
    phones: [
      {
        image: {
          src: `${IMAGES}/state-slot-taken.webp`,
          alt: "Message “This time was just booked” with two other options to choose from.",
          ...STATE_SCREEN,
        },
        caption: "Slot taken",
      },
      {
        image: {
          src: `${IMAGES}/state-cancel-booking.webp`,
          alt: "Question “Cancel this booking?” with the terms and a highlighted “Keep booking” button.",
          ...STATE_SCREEN,
        },
        caption: "cancellation confirmation",
      },
      {
        image: {
          src: `${IMAGES}/state-offline.webp`,
          alt: "“You’re offline” screen with “Try again” and “Open my bookings” buttons.",
          ...STATE_SCREEN,
        },
        caption: "offline",
      },
    ],
  },

  library: {
    intro: {
      tag: "Library · prototype",
      title: "Components",
      titleAccent: "and prototype",
      paragraphs: [
        "A library of 36 components with states; the app screens are built from it. I turned the booking flow into a clickable prototype in Figma.",
      ],
    },
    figure: {
      image: {
        src: `${VIDEOS}/screen-flow-b-poster.jpg`,
        alt: "The prototype in Figma: onboarding and booking screens connected with arrows.",
        width: 2268,
        height: 1996,
        video: {
          src: `${VIDEOS}/screen-flow-b.mp4`,
          poster: `${VIDEOS}/screen-flow-b-poster.jpg`,
        },
      },
    },
  },

  results: {
    intro: {
      tag: "Next step",
      title: "How I'll test it",
      titleAccent: "with players",
      paragraphs: [
        "A booking that took six stages and 9 to 43 minutes in the chat becomes one flow in the app: club, date, coach, court, summary, payment. The court number, the coach and the payment status are visible before the game. It hasn't been tested yet. The next step is a usability test with 5 players, against three criteria:",
      ],
    },
    cards: [
      {
        title: "Faster than the chat",
        text: "Booking a court and paying takes less time than the faster chat: under 9 minutes.",
      },
      {
        title: "No admin needed",
        text: "The player books and pays without sending the club a single message.",
      },
      {
        title: "Knows where to go",
        text: "Before the game, the player can name the court number and the coach.",
      },
    ],
  },

  otherProjects: {
    tag: "Other projects",
    title: "See more",
    slugs: ["lunaflow", "sono", "the-coat", "estateon"],
  },
};
