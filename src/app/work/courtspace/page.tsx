import { BookingFlowSection } from "@/components/case/BookingFlowSection";
import { CasePage } from "@/components/case/CasePage";
import { ChatAuditSection } from "@/components/case/ChatAuditSection";
import { KeyDecisionSection } from "@/components/case/KeyDecisionSection";
import { NumberedCardsSection } from "@/components/case/NumberedCardsSection";
import { OtherProjectsSection } from "@/components/case/OtherProjectsSection";
import { OverviewSection } from "@/components/case/OverviewSection";
import { PosterFigureSection } from "@/components/case/PosterFigureSection";
import { ShowcaseSection } from "@/components/case/ShowcaseSection";
import { SolutionTableSection } from "@/components/case/SolutionTableSection";
import { StatementPanel } from "@/components/case/StatementPanel";
import { StoryPanel } from "@/components/case/StoryPanel";
import { SystemStatesSection } from "@/components/case/SystemStatesSection";
import { COURTSPACE } from "@/content/cases/courtspace";
import { getProject, getProjectHref } from "@/content/projects";
import { jetbrainsMono, mulish, oswald } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";
import { getPageMetadata } from "@/lib/page-metadata";

const project = getProject(COURTSPACE.slug);

export const metadata = getPageMetadata({
  title: `${project.title} — Ruslana, Product Designer`,
  description: project.searchDescription,
  path: getProjectHref(project),
});

const FONTS = classNames(
  jetbrainsMono.variable,
  mulish.variable,
  oswald.variable,
);

export default function CourtSpacePage() {
  return (
    <CasePage study={COURTSPACE} isDark className={FONTS}>
      <OverviewSection
        {...COURTSPACE.overview}
        tagVariant="dark"
        textClassName="font-mulish"
      />
      <div className="flex flex-col gap-8 @3xl:mt-10">
        <StatementPanel {...COURTSPACE.statement} />
        <StoryPanel {...COURTSPACE.story} />
      </div>
      <ChatAuditSection {...COURTSPACE.research} />
      <ShowcaseSection
        mosaic={COURTSPACE.mosaic}
        figure={COURTSPACE.showcase}
        className="@3xl:mt-10"
      />
      <SolutionTableSection {...COURTSPACE.solution} />
      <NumberedCardsSection {...COURTSPACE.club} className="@3xl:mt-26" />
      <NumberedCardsSection {...COURTSPACE.priorities} className="@3xl:mt-6" />
      <KeyDecisionSection {...COURTSPACE.keyDecision} />
      <BookingFlowSection {...COURTSPACE.flow} />
      <PosterFigureSection
        {...COURTSPACE.iteration}
        className="gap-10 @3xl:mt-26 @3xl:gap-46"
      />
      <SystemStatesSection {...COURTSPACE.systemStates} />
      <PosterFigureSection {...COURTSPACE.library} isFullBleed />
      <NumberedCardsSection {...COURTSPACE.results} id="results" />
      <OtherProjectsSection {...COURTSPACE.otherProjects} tagVariant="mono" />
    </CasePage>
  );
}
