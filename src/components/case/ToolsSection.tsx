import Image from "next/image";
import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { ToolsContent } from "@/content/cases/types";

type ToolsSectionProps = ToolsContent;

export const ToolsSection = ({ tag, title, logos }: ToolsSectionProps) => (
  <CaseSection className="gap-10">
    <Reveal className="flex flex-col items-start gap-2">
      <CaseTag>{tag}</CaseTag>
      <h2 className="text-h2">{title}</h2>
    </Reveal>
    <ul className="grid grid-cols-2 gap-3 @lg:grid-cols-3 @3xl:grid-cols-6">
      {logos.map((logo) => (
        <Reveal
          as="li"
          key={logo.src}
          className="flex h-36.75 items-center justify-center rounded-cover bg-surface-panel px-3"
        >
          <Image {...logo} alt={logo.alt} />
        </Reveal>
      ))}
    </ul>
  </CaseSection>
);
