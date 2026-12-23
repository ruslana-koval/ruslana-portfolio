import { BentoSection } from "@/components/case/BentoSection";
import { CasePage } from "@/components/case/CasePage";
import { ColourTypeSection } from "@/components/case/ColourTypeSection";
import { DecisionCardsSection } from "@/components/case/DecisionCardsSection";
import { FactsSection } from "@/components/case/FactsSection";
import { KeyScreensSection } from "@/components/case/KeyScreensSection";
import { NumberedCardsSection } from "@/components/case/NumberedCardsSection";
import { OtherProjectsSection } from "@/components/case/OtherProjectsSection";
import { PhonesSection } from "@/components/case/PhonesSection";
import { UiKitSection } from "@/components/case/UiKitSection";
import { ValueSection } from "@/components/case/ValueSection";
import { SONO } from "@/content/cases/sono";
import { getProject, getProjectHref } from "@/content/projects";
import { anton, jetbrainsMono } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";
import { getPageMetadata } from "@/lib/page-metadata";

const project = getProject(SONO.slug);

export const metadata = getPageMetadata({
  title: `${project.title} — Ruslana, Product Designer`,
  description: project.searchDescription,
  path: getProjectHref(project),
});

const FONTS = classNames(anton.variable, jetbrainsMono.variable);

export default function SonoPage() {
  return (
    <CasePage study={SONO} isDark className={FONTS}>
      {/* `contents` keeps the sections in the column of the template. */}
      <div data-corners="soft" className="contents">
        <FactsSection {...SONO.overview} className="@3xl:mt-10" />
        <NumberedCardsSection {...SONO.problem} variant="quiet" isTextOnTop />
        <PhonesSection {...SONO.idea} className="@3xl:mt-26" />
        <DecisionCardsSection {...SONO.decisions} className="@3xl:mt-14" />
        <KeyScreensSection {...SONO.keyScreens} className="@3xl:mt-30" />
        <UiKitSection {...SONO.uiKit} />
        <BentoSection {...SONO.bento} className="@3xl:mt-26" />
        <ColourTypeSection {...SONO.colourAndType} className="@3xl:mt-30" />
        <ValueSection {...SONO.value} />
      </div>
      <OtherProjectsSection {...SONO.otherProjects} tagVariant="plain" />
    </CasePage>
  );
}
