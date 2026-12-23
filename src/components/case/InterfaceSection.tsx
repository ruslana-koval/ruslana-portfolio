import { CaseSection } from "@/components/case/CaseSection";
import { MediaCard } from "@/components/case/MediaCard";
import { SectionHeader } from "@/components/case/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { InterfaceContent } from "@/content/cases/types";

type InterfaceSectionProps = InterfaceContent;

export const InterfaceSection = ({ intro, screens }: InterfaceSectionProps) => (
  <CaseSection className="gap-10 lg:gap-26">
    <SectionHeader {...intro} />
    <ul className="grid gap-6 @2xl:grid-cols-2">
      {screens.map(({ image, tag, title, text }) => (
        <Reveal
          as="li"
          key={title}
          className="flex flex-col gap-4 rounded-cover bg-surface-subtle p-3 pb-5"
        >
          <MediaCard
            image={image}
            tag={tag}
            isInset
            isTagCaption
            className="aspect-[455/340]"
          />
          <div className="flex flex-col gap-2 px-3">
            <h3 className="text-cover-title leading-tight tracking-snug">{title}</h3>
            <p className="text-body leading-normal text-ink-body">{text}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  </CaseSection>
);
