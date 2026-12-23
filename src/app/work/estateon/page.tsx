import { CasePage } from "@/components/case/CasePage";
import { FeatureCardsSection } from "@/components/case/FeatureCardsSection";
import { MediaTextSection } from "@/components/case/MediaTextSection";
import { OtherProjectsSection } from "@/components/case/OtherProjectsSection";
import { OverviewSection } from "@/components/case/OverviewSection";
import { TopicFigureSection } from "@/components/case/TopicFigureSection";
import { TopicsSection } from "@/components/case/TopicsSection";
import { ESTATEON } from "@/content/cases/estateon";
import { getProject, getProjectHref } from "@/content/projects";
import { montserrat, mulish } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";
import { getPageMetadata } from "@/lib/page-metadata";

const project = getProject(ESTATEON.slug);

export const metadata = getPageMetadata({
  title: `${project.title} — Ruslana, Product Designer`,
  description: project.searchDescription,
  path: getProjectHref(project),
});

const FONTS = classNames(montserrat.variable, mulish.variable);

export default function EstateonPage() {
  return (
    <CasePage study={ESTATEON} className={FONTS}>
      {/* `contents` keeps the sections in the column of the template. */}
      <div data-corners="tight" className="contents">
        <OverviewSection
          {...ESTATEON.overview}
          logo={ESTATEON.logo}
          tagVariant="outline"
          textClassName="font-mulish [&>p]:font-medium"
        />
        <TopicsSection topics={ESTATEON.brief} />
        <FeatureCardsSection cards={ESTATEON.features} />
        <TopicFigureSection
          {...ESTATEON.solution}
          id="solution"
          isFullBleed
          textGapClassName="gap-4 @3xl:gap-7"
          className="gap-10 @3xl:mt-29 @3xl:gap-19"
        />
        <MediaTextSection rows={ESTATEON.interface} className="@3xl:mt-2.5" />
        <TopicFigureSection
          {...ESTATEON.designSystem}
          id="design-system"
          className="gap-10 @3xl:mt-36"
        />
        <TopicFigureSection
          {...ESTATEON.landing}
          id="landing"
          isFullBleed
          textGapClassName="gap-4 @3xl:gap-7"
          className="gap-10 @3xl:gap-16"
        />
        <TopicsSection
          topics={ESTATEON.value}
          isInColumns
          className="@3xl:-mt-10"
        />
      </div>
      <OtherProjectsSection {...ESTATEON.otherProjects} tagVariant="quiet" />
    </CasePage>
  );
}
