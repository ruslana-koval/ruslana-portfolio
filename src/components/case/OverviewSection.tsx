import Image from "next/image";
import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag, type CaseTagVariant } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseImage, OverviewContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type OverviewSectionProps = OverviewContent & {
  logo?: CaseImage;
  /** Name of the product as a picture. Replaces the title. */
  wordmark?: CaseImage;
  tagVariant?: CaseTagVariant;
  /** Font of the text, when it differs from the rest of the site. */
  textClassName?: string;
};

export const OverviewSection = ({
  tag,
  title,
  paragraphs,
  facts,
  logo,
  wordmark,
  tagVariant,
  textClassName,
}: OverviewSectionProps) => (
  <CaseSection id="overview">
    <div className="grid gap-10 @3xl:grid-cols-2 @3xl:gap-12">
      <Reveal className="flex flex-col items-start gap-3">
        <CaseTag variant={tagVariant}>{tag}</CaseTag>
        {wordmark ? (
          <h1 className="flex max-w-full items-center gap-3.5">
            {logo && <Image {...logo} alt={logo.alt} className="size-14" />}
            <Image {...wordmark} alt={title} className="min-w-0" />
          </h1>
        ) : (
          <div className="flex items-center gap-4">
            {logo && (
              <Image
                {...logo}
                alt={logo.alt}
                className="size-11 sm:size-14"
              />
            )}
            <h1 className="text-display sm:text-display-xl">{title}</h1>
          </div>
        )}
        <div
          className={classNames(
            "flex flex-col gap-4 text-article",
            textClassName,
          )}
        >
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
              <dd className={classNames("text-list", textClassName)}>{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </CaseSection>
);
