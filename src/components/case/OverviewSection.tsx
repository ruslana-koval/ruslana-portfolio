import Image from "next/image";
import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseImage, OverviewContent } from "@/content/cases/types";

type OverviewSectionProps = OverviewContent & {
  logo: CaseImage;
};

export const OverviewSection = ({
  tag,
  title,
  paragraphs,
  facts,
  logo,
}: OverviewSectionProps) => (
  <CaseSection id="overview">
    <div className="grid gap-10 @3xl:grid-cols-2 @3xl:gap-12">
      <Reveal className="flex flex-col items-start gap-3">
        <CaseTag>{tag}</CaseTag>
        <div className="flex items-center gap-4">
          <Image
            {...logo}
            alt={logo.alt}
            className="size-11 sm:size-14"
          />
          <h1 className="text-display sm:text-display-xl">{title}</h1>
        </div>
        <div className="flex flex-col gap-4 text-article">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <dl className="divide-y divide-line">
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0"
            >
              <dt className="text-body-sm text-ink-muted">{label}</dt>
              <dd className="text-list">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </CaseSection>
);
