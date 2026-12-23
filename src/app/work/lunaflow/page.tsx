import { CaseFigure } from "@/components/case/CaseFigure";
import { CasePage } from "@/components/case/CasePage";
import { CharacterSection } from "@/components/case/CharacterSection";
import { DesignSystemSection } from "@/components/case/DesignSystemSection";
import { FirstVersionSection } from "@/components/case/FirstVersionSection";
import { InsightsSection } from "@/components/case/InsightsSection";
import { InterfaceSection } from "@/components/case/InterfaceSection";
import { MobileSection } from "@/components/case/MobileSection";
import { OtherProjectsSection } from "@/components/case/OtherProjectsSection";
import { OverviewSection } from "@/components/case/OverviewSection";
import { ResearchSection } from "@/components/case/ResearchSection";
import { SolutionSection } from "@/components/case/SolutionSection";
import { SummarySection } from "@/components/case/SummarySection";
import { TestingSection } from "@/components/case/TestingSection";
import { ToolsSection } from "@/components/case/ToolsSection";
import { LUNAFLOW } from "@/content/cases/lunaflow";
import { getProject, getProjectHref } from "@/content/projects";
import { getPageMetadata } from "@/lib/page-metadata";

const project = getProject(LUNAFLOW.slug);

export const metadata = getPageMetadata({
  title: `${project.title} — Ruslana, Product Designer`,
  description: project.searchDescription,
  path: getProjectHref(project),
});

export default function LunaFlowPage() {
  return (
    <CasePage study={LUNAFLOW}>
      <OverviewSection {...LUNAFLOW.overview} logo={LUNAFLOW.logo} />
      <SummarySection {...LUNAFLOW.summary} />
      <ResearchSection {...LUNAFLOW.research} />
      <InsightsSection {...LUNAFLOW.insights} />
      <FirstVersionSection {...LUNAFLOW.firstVersion} />
      <TestingSection {...LUNAFLOW.testing} />
      <SolutionSection {...LUNAFLOW.solution} />
      <InterfaceSection {...LUNAFLOW.interface} />
      <CaseFigure {...LUNAFLOW.showcase} isFullBleed />
      <CharacterSection {...LUNAFLOW.character} />
      <CaseFigure {...LUNAFLOW.scene} />
      <DesignSystemSection {...LUNAFLOW.designSystem} />
      <MobileSection {...LUNAFLOW.mobile} />
      <ToolsSection {...LUNAFLOW.tools} />
      <OtherProjectsSection {...LUNAFLOW.otherProjects} />
    </CasePage>
  );
}
