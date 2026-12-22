import type { Metadata } from "next";
import { CasePage } from "@/components/case/CasePage";
import { FirstVersionSection } from "@/components/case/FirstVersionSection";
import { InsightsSection } from "@/components/case/InsightsSection";
import { OverviewSection } from "@/components/case/OverviewSection";
import { ResearchSection } from "@/components/case/ResearchSection";
import { SummarySection } from "@/components/case/SummarySection";
import { TestingSection } from "@/components/case/TestingSection";
import { LUNAFLOW } from "@/content/cases/lunaflow";
import { getProject } from "@/content/projects";

const { title, description } = getProject(LUNAFLOW.slug);

export const metadata: Metadata = {
  title: `${title} — Ruslana, Product Designer`,
  description,
};

export default function LunaFlowPage() {
  return (
    <CasePage study={LUNAFLOW}>
      <OverviewSection {...LUNAFLOW.overview} logo={LUNAFLOW.logo} />
      <SummarySection {...LUNAFLOW.summary} />
      <ResearchSection {...LUNAFLOW.research} />
      <InsightsSection {...LUNAFLOW.insights} />
      <FirstVersionSection {...LUNAFLOW.firstVersion} />
      <TestingSection {...LUNAFLOW.testing} />
      {/* Anchor for the nav until the Solution section is built. */}
      <div id="solution" className="scroll-mt-26" />
    </CasePage>
  );
}
