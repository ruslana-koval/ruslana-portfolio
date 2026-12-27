import Image from "next/image";
import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { SectionHeader } from "@/components/case/SectionHeader";
import { SwatchRow } from "@/components/case/SwatchRow";
import { TypefaceCards } from "@/components/case/TypefaceCards";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { Reveal } from "@/components/ui/Reveal";
import type { DesignSystemContent } from "@/content/cases/types";

type DesignSystemSectionProps = DesignSystemContent;

const LIBRARY_SIZES =
  "(min-width: 1080px) 453px, (min-width: 1024px) 65vw, (min-width: 810px) 50vw, 100vw";

export const DesignSystemSection = ({
  intro,
  typeface,
  swatches,
  library,
}: DesignSystemSectionProps) => (
  <CaseSection className="gap-8">
    <SectionHeader {...intro} />
    <div className="flex flex-col gap-4">
      <TypefaceCards {...typeface} />
      <SwatchRow swatches={swatches} />
    </div>
    <div className="grid gap-3 @2xl:grid-cols-[minmax(0,453fr)_minmax(0,517fr)]">
      <Reveal as="figure" className="relative aspect-[453/513] overflow-hidden rounded-cover bg-surface-panel">
        {library.image.video ? (
          <CoverVideo
            video={library.image.video}
            image={library.image}
            sizes={LIBRARY_SIZES}
          />
        ) : (
          <Image
            src={library.image.src}
            alt={library.image.alt}
            fill
            sizes={LIBRARY_SIZES}
            className="object-cover"
          />
        )}
        <figcaption className="absolute bottom-5 left-5">
          <GlassCaption>{library.caption}</GlassCaption>
        </figcaption>
      </Reveal>
      <Reveal className="flex flex-col justify-between gap-16 rounded-cover bg-surface-subtle p-6 sm:p-8">
        <CaseTag>{library.tag}</CaseTag>
        <div className="flex flex-col gap-3">
          <h3 className="text-statement leading-normal font-semibold tracking-snug">{library.title}</h3>
          <p className="text-body-lg leading-normal tracking-snug text-ink-muted">
            {library.text}
          </p>
        </div>
      </Reveal>
    </div>
  </CaseSection>
);
