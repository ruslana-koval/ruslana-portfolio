import type { CarouselLabels } from "@/components/ui/Carousel";
import type { IconName } from "@/components/ui/Icon";
import type { ProjectSlug } from "@/content/projects";

export type CaseImage = {
  src: string;
  /** Empty for decorative images. */
  alt: string;
  width: number;
  height: number;
};

export type CaseSectionId = "overview" | "research" | "testing" | "solution";

export type SectionIntro = {
  tag: string;
  title: string;
  paragraphs: string[];
  note?: string;
};

export type CaptionedImage = {
  image: CaseImage;
  tag: string;
};

export type OverviewContent = {
  tag: string;
  title: string;
  paragraphs: string[];
  facts: Array<{ label: string; value: string }>;
};

export type SummaryContent = SectionIntro & {
  mascot?: { image: CaseImage; greeting: string; message: string };
  metrics: Array<{ value: string; caption: string }>;
};

/** Bar colours, defined in globals.css as `--color-chart-*`. */
export type ChartColor =
  | "coral"
  | "purple"
  | "light"
  | "orange"
  | "yellow"
  | "blue"
  | "muted";

export type SurveyChartContent = {
  question: string;
  note?: string;
  /** Shown after every value. Without it the values are numbers of people. */
  unit?: "%";
  answers: Array<{ label: string; value: number; color: ChartColor }>;
};

export type PersonaListTone = "pain" | "goal" | "neutral" | "accent";

export type Persona = {
  id: string;
  label: string;
  name: string;
  role: string;
  photo: CaseImage;
  context: string;
  statement: string;
  lists: Array<{ title: string; tone: PersonaListTone; items: string[] }>;
};

export type PersonasContent = {
  /** Read by screen readers only: the design shows no heading here. */
  label: string;
  hint: string;
  personas: Persona[];
};

export type ResearchContent = {
  intro: SectionIntro;
  steps: string[];
  interviews: {
    board: CaptionedImage;
    tag: string;
    title: string;
    text: string;
  };
  survey: {
    tag: string;
    value: string;
    unit: string;
    text: string;
    carousel: CarouselLabels;
    charts: SurveyChartContent[];
  };
  personas: PersonasContent;
  userStories: {
    tag: string;
    title: string;
    text: string;
    /** A few stories from the board as real text. */
    stories: {
      label: string;
      items: Array<{ tag: string; text: string }>;
    };
    board: CaptionedImage;
  };
};

export type InsightsContent = {
  tag: string;
  title: string;
  stats: Array<{ value: string; lead?: string; text: string; source: string }>;
  decisions: {
    tag: string;
    items: Array<{
      icon: IconName;
      label: string;
      title: string;
      text: string;
    }>;
  };
};

export type FirstVersionContent = {
  intro: SectionIntro;
  wireframes: CaptionedImage;
  tag: string;
  title: string;
  text: string;
  tasks: string[];
};

export type ResultsTableContent = {
  caption: string;
  columns: {
    task: string;
    success: string;
    time: string;
    misclicks: string;
    observation: string;
  };
  rows: Array<{
    task: string;
    success: string;
    time: string;
    misclicks: string;
    observation: string;
  }>;
};

export type FindingLayout = "wide" | "tall" | "small";

export type Finding = {
  /** Card colours: `[data-tone]` inside the case theme in globals.css. */
  tone: string;
  layout: FindingLayout;
  tag: string;
  title: string;
  text: string;
  /** Large circle rising from the bottom of the card. */
  hasHorizon?: boolean;
  /** Pictures; `className` places them in the art area. */
  art: Array<{ image: CaseImage; className: string }>;
  /** Decorative stars around the pictures, as placement classes. */
  sparks?: string[];
  /** One star in the top right corner of the card. */
  hasCornerSpark?: boolean;
};

export type TestingContent = {
  intro: SectionIntro;
  results: ResultsTableContent;
  heatmaps: CaptionedImage[];
  findings: Finding[];
  takeaways: {
    tag: string;
    items: Array<{ title: string; text: string }>;
  };
};

export type CaseStudy = {
  slug: ProjectSlug;
  /** Short category shown next to the name in the sticky header. */
  category: string;
  logo: CaseImage;
  nav: Array<{ id: CaseSectionId; label: string }>;
  hero: { image: CaseImage; caption: string };
  overview: OverviewContent;
  summary: SummaryContent;
  research: ResearchContent;
  insights: InsightsContent;
  firstVersion: FirstVersionContent;
  testing: TestingContent;
};
