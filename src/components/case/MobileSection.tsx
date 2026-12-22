import { CaseSection } from "@/components/case/CaseSection";
import { MediaMosaic } from "@/components/case/MediaMosaic";
import { SectionHeader } from "@/components/case/SectionHeader";
import type { MobileContent } from "@/content/cases/types";

type MobileSectionProps = MobileContent;

export const MobileSection = ({ intro, ...media }: MobileSectionProps) => (
  <CaseSection className="gap-6">
    <SectionHeader {...intro} />
    <MediaMosaic {...media} />
  </CaseSection>
);
