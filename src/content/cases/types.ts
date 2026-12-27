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

export type CaseSectionId =
  | "overview"
  | "research"
  | "testing"
  | "solution"
  | "mobile"
  | "design-system"
  | "landing"
  | "results"
  | "idea"
  | "ui-kit"
  | "value";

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

/** Piece of a sentence. A picture sits in the line like a word. */
export type RichTextPart =
  | { text: string; tone?: "accent" | "faded" }
  | { image: CaseImage };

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

export type Persona = {
  id: string;
  label: string;
  name: string;
  role: string;
  photo: CaseImage;
  context: string;
  statement: string;
  lists: Array<{ title: string; items: string[] }>;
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
  layout: FindingLayout;
  tag: string;
  title: string;
  text: string;
  /** Pictures; `className` places them in the art area. */
  art: Array<{ image: CaseImage; className: string }>;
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

/** One large picture, with a glass caption if there is something to add. */
export type FigureContent = {
  image: CaseMedia;
  /** Width / height on phones: a narrow frame enlarges the middle. */
  phoneRatio?: string;
  caption?: string;
};

export type CaptionedFigureContent = FigureContent & { caption: string };

export type CharacterState = {
  id: string;
  /** Card colours: `[data-tone]` inside the case theme in globals.css. */
  tone: string;
  title: string;
  subtitle: string;
  /** One of `CharacterContent["triggers"]`. */
  trigger: string;
  /** The situation in which the character appears. */
  when: string;
  image: CaseImage;
};

export type CharacterContent = {
  tag: string;
  /** "Meet" + the name, which takes the accent colour. */
  greeting: string;
  name: string;
  lead: string;
  story: string;
  /** Brand colours of the character. The values are content, not styling. */
  colors: Array<{ value: string; isDark: boolean }>;
  triggers: string[];
  /** Read by screen readers only. */
  triggersLabel: string;
  triggerPrefix: string;
  whenLabel: string;
  carousel: CarouselLabels;
  /** The first state is selected on load. */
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
  library: CaptionedFigureContent & {
    tag: string;
    title: string;
    text: string;
  };
};

/** Tall picture, wide picture, then two small ones. */
export type MosaicContent = {
  tall: CaseMedia;
  wide: CaseMedia;
  small: Array<{
    image: CaseMedia;
    tag?: string;
    /** Own shape on phones, where a tall tile takes the whole width. */
    narrowLayout?: "video" | "portrait";
  }>;
};

export type MobileContent = MosaicContent & { intro: SectionIntro };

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

/** Text and a device drawn over the hero picture. */
export type HeroPosterContent = {
  wordmark: string;
  device: CaseImage;
  title: string;
  meta: string;
};

/** Glass note over the hero picture. `position` places it on wide screens. */
export type HeroNote = {
  position: "left" | "top-right" | "bottom-right";
  title: string;
  text: string;
};

/** Hero that opens with a two-tone page title above the picture. */
export type HeroIntroContent = {
  image: CaseMedia;
  meta: Array<{ label: string; value: string }>;
  title: string;
  titleFaded: string;
  lead: string;
  notes: HeroNote[];
};

/** What the case template needs. Every case adds its own sections. */
export type CaseStudy = {
  slug: ProjectSlug;
  /** Short category shown next to the name in the sticky header. */
  category: string;
  logo?: CaseImage;
  nav: Array<{ id: CaseSectionId; label: string }>;
  hero:
    | {
        image: CaseMedia;
        caption: string;
        /** Middle of the device, in percent of the picture width. */
        deviceCenter?: number;
        poster?: HeroPosterContent;
      }
    | HeroIntroContent;
};

export type LunaFlowStudy = CaseStudy & {
  logo: CaseImage;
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

/** Two-tone heading: the second line takes the accent colour. */
export type PosterIntro = {
  tag: string;
  title: string;
  titleAccent: string;
  paragraphs: string[];
};

export type StatementContent = {
  background: CaseImage;
  logo: CaseImage;
  parts: RichTextPart[];
};

export type StoryContent = {
  tag: string;
  text: string;
  /** One string per line. */
  title: string[];
  image: CaseImage;
};

export type NumberedCard = { title: string; text: string };

export type ChatAuditContent = {
  tag: string;
  /** One list of parts per line. */
  quote: RichTextPart[][];
  chats: { images: CaseImage[]; source: string; date: string };
  method: { tag: string; text: string };
  stages: { label: string; items: NumberedCard[] };
  stats: Array<{ value: string; caption: string }>;
  market: PosterIntro;
};

export type SolutionTableContent = {
  caption: string;
  columns: { problem: string; solution: string; screen: string };
  rows: Array<{ problem: string; solution: string; screen: string }>;
};

export type NumberedCardsContent = { intro: PosterIntro; cards: NumberedCard[] };

export type PhoneShot = { image: CaseImage; label?: string; caption: string };

export type KeyDecisionContent = {
  intro: PosterIntro;
  phones: PhoneShot[];
  takeaway: { tag: string; text: string };
};

/** Element that gets pressed on an app screen, in pixels of its picture. */
export type TapTarget = {
  x: number;
  y: number;
  width: number;
  height: number;
  shape: "button" | "chip" | "card";
  /** Shows a spinner on the button before the next screen. */
  isLoading?: boolean;
};

export type FlowStep = {
  title: string;
  /** Payment is a part of the booking without a number of its own. */
  number?: string;
  captions: string[];
  image: CaseImage;
  /** Missing on the last screen. */
  tap?: TapTarget;
};

export type BookingFlowContent = {
  intro: PosterIntro;
  steps: FlowStep[];
};

export type CourtSpaceStudy = CaseStudy & {
  overview: OverviewContent & { wordmark: CaseImage };
  statement: StatementContent;
  story: StoryContent;
  research: ChatAuditContent;
  mosaic: MosaicContent & { title: string[] };
  showcase: FigureContent;
  solution: { intro: PosterIntro; table: SolutionTableContent };
  club: NumberedCardsContent;
  priorities: NumberedCardsContent;
  keyDecision: KeyDecisionContent;
  flow: BookingFlowContent;
  iteration: { intro: PosterIntro; figure: FigureContent };
  systemStates: { intro: PosterIntro; phones: PhoneShot[] };
  library: { intro: PosterIntro; figure: FigureContent };
  results: NumberedCardsContent;
  otherProjects: OtherProjectsContent;
};

export type EditorialIntro = {
  tag?: string;
  title: string;
  paragraphs: string[];
};

export type TextBlockContent = { title: string; paragraphs: string[] };

/** Paragraph that opens with its topic in bold. */
export type LabelledParagraph = { label: string; text: string };

export type TopicContent = {
  title: string;
  paragraphs: Array<string | LabelledParagraph>;
};

export type StatementQuoteContent = { text: string; note?: string };

export type ComparisonContent = {
  intro: EditorialIntro;
  cards: Array<{
    image: CaptionedImage;
    label: string;
    text: string;
    /** The new version takes the accent colour. */
    isAfter?: boolean;
  }>;
};

export type GuidelineSwatch = { name: string; value: string; isDark: boolean };

export type GuidelineContent = {
  eyebrow: string[];
  typeface: {
    tag: string;
    specimen: string;
    weights: Array<{ label: string; value: number }>;
    size: string;
    name: string;
  };
  note: { label: string; text: string };
  /** Product card behind, promo card in front. */
  cards: { back: CaseMedia; front: CaseMedia };
  palette: { tag: string; swatches: GuidelineSwatch[] };
};

export type OutcomeContent = {
  solution: TextBlockContent;
  value: TextBlockContent & { image: CaseMedia };
  closing: CaseMedia[];
};

export type TheCoatStudy = CaseStudy & {
  overview: OverviewContent & { wordmark: CaseImage };
  question: StatementQuoteContent;
  about: TextBlockContent[];
  comparison: ComparisonContent;
  solution: StatementQuoteContent;
  banner: FigureContent;
  mobile: MosaicContent & { intro: EditorialIntro };
  desktop: { intro: EditorialIntro; figure: FigureContent };
  uiKit: { intro: EditorialIntro; figure: FigureContent };
  designSystem: { intro: EditorialIntro; guideline: GuidelineContent };
  outcome: OutcomeContent;
  otherProjects: OtherProjectsContent;
};

export type FactsContent = {
  facts: Array<{ label: string; value: string }>;
  text: string;
};

/** Dark card with a heading at the bottom and, optionally, a warm glow. */
export type GlowCardContent = {
  tag?: string;
  title: string;
  text: string;
  hasGlow?: boolean;
};

export type BentoContent = {
  logo: CaseMedia;
  dock: CaseImage;
  /** One row of icons from the UI kit. */
  icons: { label: string; images: CaseImage[] };
  wallpaper: CaseMedia;
  arrow: CaseImage;
};

export type TypeSpecimenContent = {
  label: string;
  weights: string;
  name: string;
  /** Sample alphabet, one string per line. */
  glyphs: string[];
};

export type SonoStudy = CaseStudy & {
  overview: FactsContent;
  problem: NumberedCardsContent;
  idea: { intro: PosterIntro; phones: PhoneShot[] };
  decisions: { intro: PosterIntro; cards: GlowCardContent[] };
  keyScreens: { intro: PosterIntro; screens: CaptionedImage[] };
  uiKit: {
    intro: PosterIntro;
    steps: NumberedCard[];
    board: CaptionedImage;
    library: GlowCardContent;
  };
  bento: BentoContent;
  colourAndType: {
    intro: PosterIntro;
    typeface: TypeSpecimenContent;
    swatches: GuidelineSwatch[];
  };
  value: {
    intro: PosterIntro;
    cards: GlowCardContent[];
    nextSteps: { title: string; items: NumberedCard[] };
  };
  otherProjects: OtherProjectsContent;
};

export type FeatureCardContent = TopicContent & {
  image: CaseMedia;
  /**
   * `wide` puts the picture next to the text and takes the whole row.
   * `bleed` runs the picture to the edges of the card.
   */
  layout: "wide" | "bleed" | "inset";
};

export type TopicFigureContent = { intro: TopicContent; figure: FigureContent };

export type MediaTextContent = TopicContent & {
  image: CaseImage;
  isImageFirst?: boolean;
};

export type EstateonStudy = CaseStudy & {
  logo: CaseImage;
  overview: OverviewContent & { wordmark: CaseImage };
  brief: TopicContent[];
  features: FeatureCardContent[];
  solution: TopicFigureContent;
  interface: MediaTextContent[];
  designSystem: TopicFigureContent;
  landing: TopicFigureContent;
  value: TopicContent[];
  otherProjects: OtherProjectsContent;
};
