import type { ProjectSlug } from "@/content/projects";

export const HERO = {
  title:
    "I design digital products and interfaces that are clear, useful and good to look at.",
  contactLabel: "Get in touch",
  resumeLabel: "View CV",
};

export type Platform = "web" | "mobile";
export type WorkFilter = "all" | Platform;

export type WorkItem = {
  /** Name, tag and link come from `PROJECTS`. */
  slug: ProjectSlug;
  platforms: Platform[];
  cover: string;
  coverAlt: string;
};

export const WORK: {
  title: string;
  description: string;
  filters: Array<{ value: WorkFilter; label: string }>;
  items: WorkItem[];
} = {
  title: "Work",
  description: "Selected projects, newest first.",
  filters: [
    { value: "all", label: "All" },
    { value: "web", label: "Web" },
    { value: "mobile", label: "Mobile" },
  ],
  items: [
    {
      slug: "lunaflow",
      platforms: ["web", "mobile"],
      cover: "/images/home/lunaflow-cover.jpg",
      coverAlt: "Learning dashboard with the Luna AI planner on a laptop",
    },
    {
      slug: "courtspace",
      platforms: ["mobile"],
      cover: "/images/home/courtspace-cover.jpg",
      coverAlt:
        "Court booking app on a phone, next to a tennis racket and ball on a clay court",
    },
    {
      slug: "the-coat",
      platforms: ["web", "mobile"],
      cover: "/images/home/the-coat-cover.jpg",
      coverAlt: "Clothing store with styled outfits on a laptop on a chair",
    },
    {
      slug: "sono",
      platforms: ["mobile"],
      cover: "/images/home/sono-cover.jpg",
      coverAlt: "Music app home screen on a phone against dark rock",
    },
    {
      slug: "estateon",
      platforms: ["web"],
      cover: "/images/home/estateon-cover.jpg",
      coverAlt: "Property list and building details on a laptop",
    },
  ],
};

export type Recommendation = {
  name: string;
  role: string;
  avatar: string;
  /** Full text. The card shows the first lines. */
  text: string;
};

export const RECOMMENDATIONS: {
  title: string;
  seeAllLabel: string;
  readFullLabel: string;
  previousLabel: string;
  nextLabel: string;
  items: Recommendation[];
} = {
  title: "Recommendations",
  seeAllLabel: "See all recommendations on LinkedIn",
  readFullLabel: "Read full version on LinkedIn",
  previousLabel: "Previous recommendation",
  nextLabel: "Next recommendation",
  items: [
    {
      name: "Iryna A",
      role: "Product Owner / Project Manager at Novicode",
      avatar: "/images/home/iryna-a.jpg",
      text: `I had the pleasure of working with Ruslana from September 2023 on a mobile application project for Android. Throughout our collaboration, Ruslana consistently demonstrated a high level of professionalism in UX/UI, strong teamwork, and a deep sense of responsibility.

As a professional in the field of UI/UX design, Ruslana's contributions to our project were invaluable. Her ability to translate complex ideas into user-friendly and visually appealing design solutions was truly commendable. The design work she delivered consistently exceeded our expectations.

Ruslana was not only a skilled designer but also an excellent team player. She actively engaged in our Scrum team, contributed to productive discussions, and worked effectively with colleagues to meet project goals. Her commitment to project success and her ability to manage her tasks and time efficiently were remarkable.

I have no hesitation in recommending Ruslana as a UI/UX designer. Her dedication, expertise, and collaborative approach make her a valuable asset to any project. I look forward to the opportunity to work with her again in the future.`,
    },
    {
      name: "Andrew Mamontov",
      role: "Senior / Lead Product Designer",
      avatar: "/images/home/andrew-mamontov.jpg",
      text: "I had the privilege of mentoring Ruslana during her studies, and I can confidently say that she proved herself to be an attentive, diligent, and creative student. Ruslana dives deeply into projects, pays great attention to detail, and consistently strives for high-quality outcomes. Her willingness to learn and improve makes her a strong candidate for any design role.",
    },
    {
      name: "Alesia Boiko",
      role: "Mentor · Founder & Design Engineer",
      avatar: "/images/home/alesia-boiko.jpg",
      text: `I worked with Ruslana during the UI/UX Design “1st Step” program.
She has a strong graphic design background, which clearly shows in her UI work: solid visual hierarchy, typography, and attention to detail. Ruslana learns very fast through feedback, quickly turning comments into stronger iterations with each version.

She is energetic, proactive, and focused on quality. I would confidently recommend Ruslana for UI/UX Designer role with strong growth potential.`,
    },
    {
      name: "Alina Ponurenko",
      role: "Product Designer",
      avatar: "/images/home/alina-ponurenko.jpg",
      text: `I supported Ruslana throughout the 1st step program as a course curator, and honestly, reviewing her work was always a pleasure.

She has a great eye for visual design, brings creativity to every task, and always goes a little beyond what’s expected of her. What I really appreciate about Ruslana is that she thinks through her design decisions, is open to feedback, and isn’t afraid to experiment and explore new ideas, even beyond the scope of the assignment.

She’s responsible, reliable, respects deadlines, and genuinely cares about the quality of her work. I really enjoyed watching her grow as a designer.

I genuinely think any team that hires Ruslana as a UX/UI Designer is hitting the jackpot!`,
    },
  ],
};
