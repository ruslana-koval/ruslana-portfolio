import type { CarouselLabels } from "@/components/ui/Carousel";
import type { IconName } from "@/components/ui/Icon";
import type { LoopVideoSource } from "@/content/media";
import type { ProjectSlug } from "@/content/projects";

export type CaseImage = {
  src: string;
  /** Empty for decorative images. */
  alt: string;
  width: number;
  height: number;
};

/** Picture that can move. The parent sets the size and the crop. */
export type CaseMedia = CaseImage & { video?: LoopVideoSource };

export type CaseSectionId = "overview" | "research" | "testing" | "solution";

export type SectionIntro = {
  tag: string;
  title: string;
  paragraphs: string[];
  note?: string;
};

export type CaptionedImage = {
  image: CaseMedia;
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

export type ChangeCardContent = {
  image: CaseImage;
  title: string;
  text: string;
};

export type SolutionContent = {
  intro: SectionIntro;
  labels: { before: string; after: string };
  changes: Array<{
    topic: string;
    before: ChangeCardContent;
    after: ChangeCardContent;
  }>;
};

export type InterfaceContent = {
  intro: SectionIntro;
  screens: Array<CaptionedImage & { title: string; text: string }>;
};

/** One large picture with a glass caption. */
export type FigureContent = {
  image: CaseMedia;
  caption: string;
};

export type CharacterState = {
  id: string;
  icon: IconName;
  /** Card colours: `[data-tone]` inside the case theme in globals.css. */
  tone: string;
  title: string;
  text: string;
  image: CaseImage;
};

export type CharacterContent = {
  tag: string;
  /** "Meet" + the name, which takes the accent colour. */
  greeting: string;
  name: string;
  paragraphs: string[];
  /** Brand colours of the character. The values are content, not styling. */
  colors: Array<{ value: string; isDark: boolean }>;
  triggers: string[];
  /** Read by screen readers only. */
  pickerLabel: string;
  /** The first state is selected on load and sits in the middle. */
  states: CharacterState[];
};

export type DesignSystemContent = {
  intro: SectionIntro;
  typeface: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    name: string;
    weightsTitle: string;
    weights: Array<{ label: string; value: number }>;
    /** Sample alphabet, one string per line. */
    glyphs: string[];
    description: string;
    specimen: string;
  };
  swatches: Array<{ name: string; value: string; isDark: boolean }>;
  library: FigureContent & { tag: string; title: string; text: string };
};

export type MobileContent = {
  intro: SectionIntro;
  /** Tall picture, wide picture, then two small ones. */
  tall: CaseImage;
  wide: CaseMedia;
  small: CaptionedImage[];
};

export type ToolsContent = {
  tag: string;
  title: string;
  logos: CaseImage[];
};

export type OtherProjectsContent = {
  tag: string;
  title: string;
  /** Case studies on this site. The first one is the next case. */
  slugs: ProjectSlug[];
};

export type CaseStudy = {
  slug: ProjectSlug;
  /** Short category shown next to the name in the sticky header. */
  category: string;
  logo: CaseImage;
  nav: Array<{ id: CaseSectionId; label: string }>;
  hero: { image: CaseMedia; caption: string };
  overview: OverviewContent;
  summary: SummaryContent;
  research: ResearchContent;
  insights: InsightsContent;
  firstVersion: FirstVersionContent;
  testing: TestingContent;
  solution: SolutionContent;
  interface: InterfaceContent;
  showcase: FigureContent;
  character: CharacterContent;
  scene: FigureContent;
  designSystem: DesignSystemContent;
  mobile: MobileContent;
  tools: ToolsContent;
  otherProjects: OtherProjectsContent;
};
