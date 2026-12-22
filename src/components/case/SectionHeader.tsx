import type { ReactNode } from "react";
import { CaseTag, type CaseTagVariant } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { SectionIntro } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type SplitHeaderProps = {
  tag?: string;
  tagVariant?: CaseTagVariant;
  /** Heading block under the tag. */
  heading: ReactNode;
  children: ReactNode;
  className?: string;
  textClassName?: string;
};

const HEADER_COLUMNS =
  "@3xl:grid-cols-[19.75rem_minmax(0,33.75rem)] @3xl:justify-between";

/** Tag and heading on the left, text on the right. */
export const SplitHeader = ({
  tag,
  tagVariant,
  heading,
  children,
  className = HEADER_COLUMNS,
  textClassName = "text-article",
}: SplitHeaderProps) => (
  <Reveal className={classNames("grid gap-6", className)}>
    <div className="flex flex-col items-start gap-3">
      {tag && <CaseTag variant={tagVariant}>{tag}</CaseTag>}
      {heading}
    </div>
    <div className={classNames("flex flex-col gap-4", textClassName)}>
      {children}
    </div>
  </Reveal>
);

type SectionHeaderProps = SectionIntro;

export const SectionHeader = ({
  tag,
  title,
  paragraphs,
  note,
}: SectionHeaderProps) => (
  <SplitHeader tag={tag} heading={<h2 className="text-h2">{title}</h2>}>
    {paragraphs.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
    {note && <p className="text-body-sm text-ink-muted">{note}</p>}
  </SplitHeader>
);
