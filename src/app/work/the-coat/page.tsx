import { CaseFigure } from "@/components/case/CaseFigure";
import { CasePage } from "@/components/case/CasePage";
import { ComparisonSection } from "@/components/case/ComparisonSection";
import { EditorialFigureSection } from "@/components/case/EditorialFigureSection";
import { EditorialMobileSection } from "@/components/case/EditorialMobileSection";
import { GuidelineSection } from "@/components/case/GuidelineSection";
import { OtherProjectsSection } from "@/components/case/OtherProjectsSection";
import { OutcomeSection } from "@/components/case/OutcomeSection";
import { OverviewSection } from "@/components/case/OverviewSection";
import { StatementQuote } from "@/components/case/StatementQuote";
import { TextRows } from "@/components/case/TextRows";
import { THE_COAT } from "@/content/cases/the-coat";
import { getProject, getProjectHref } from "@/content/projects";
import { mulish, tinos } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";
import { getPageMetadata } from "@/lib/page-metadata";

const project = getProject(THE_COAT.slug);

export const metadata = getPageMetadata({
  title: `${project.title} — Ruslana, Product Designer`,
  description: project.searchDescription,
  path: getProjectHref(project),
});

const FONTS = classNames(mulish.variable, tinos.variable);

export default function TheCoatPage() {
  return (
    <CasePage study={THE_COAT} className={FONTS}>
      {/* `contents` keeps the sections in the column of the template. */}
      <div data-corners="square" className="contents">
        <OverviewSection
          {...THE_COAT.overview}
          tagVariant="outline"
          textClassName="font-mulish [&>p]:font-medium"
        />
        <StatementQuote {...THE_COAT.question} />
        <TextRows rows={THE_COAT.about} />
        <ComparisonSection {...THE_COAT.comparison} />
        <StatementQuote {...THE_COAT.solution} id="solution" />
        <CaseFigure {...THE_COAT.banner} isFullBleed hasOwnRatio />
        <EditorialMobileSection {...THE_COAT.mobile} />
        <EditorialFigureSection
          {...THE_COAT.desktop}
          navId="solution"
          isFullBleed
          titleClassName="max-w-97"
          className="gap-10 @3xl:mt-12 @3xl:gap-26"
        />
        <EditorialFigureSection {...THE_COAT.uiKit} navId="design-system" />
        <GuidelineSection {...THE_COAT.designSystem} />
        <OutcomeSection {...THE_COAT.outcome} />
      </div>
      <OtherProjectsSection {...THE_COAT.otherProjects} tagVariant="outline" />
    </CasePage>
  );
}
