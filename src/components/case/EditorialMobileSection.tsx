import { CaseSection } from "@/components/case/CaseSection";
import { EditorialHeader } from "@/components/case/EditorialHeader";
import { MediaMosaic } from "@/components/case/MediaMosaic";
import type { TheCoatStudy } from "@/content/cases/types";

type EditorialMobileSectionProps = TheCoatStudy["mobile"];

export const EditorialMobileSection = ({
  intro,
  ...media
}: EditorialMobileSectionProps) => (
  <CaseSection id="mobile" className="gap-10 @3xl:gap-16">
    <EditorialHeader {...intro} />
    <MediaMosaic
      {...media}
      tallClassName="aspect-[368/696]"
      tagVariant="dark"
    />
  </CaseSection>
);
