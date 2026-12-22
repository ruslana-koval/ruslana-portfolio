import { CaseSection } from "@/components/case/CaseSection";
import { MediaCard } from "@/components/case/MediaCard";
import { SectionHeader } from "@/components/case/SectionHeader";
import type { MobileContent } from "@/content/cases/types";

type MobileSectionProps = MobileContent;

export const MobileSection = ({
  intro,
  tall,
  wide,
  small,
}: MobileSectionProps) => (
  <CaseSection className="gap-6">
    <SectionHeader {...intro} />
    <div className="grid gap-4 @2xl:grid-cols-2">
      <MediaCard image={tall} className="aspect-[483/651]" />
      <div className="grid gap-4 @sm:grid-cols-2 @2xl:grid-rows-2">
        <MediaCard
          image={wide}
          className="aspect-[483/317] @sm:col-span-2 @2xl:aspect-auto"
        />
        {small.map(({ image, tag }) => (
          <MediaCard
            key={tag}
            image={image}
            tag={tag}
            isTagTight
            className="aspect-[233/317] @2xl:aspect-auto"
          />
        ))}
      </div>
    </div>
  </CaseSection>
);
