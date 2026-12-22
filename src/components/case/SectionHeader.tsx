import type { ReactNode } from "react";
import { CaseTag } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { SectionIntro } from "@/content/cases/types";

type SplitHeaderProps = {
  tag: string;
  /** Heading block under the tag. */
  heading: ReactNode;
  children: ReactNode;
};

/** Tag and heading on the left, text on the right. */
export const SplitHeader = ({ tag, heading, children }: SplitHeaderProps) => (
  <Reveal className="grid gap-6 @3xl:grid-cols-[19.75rem_minmax(0,33.75rem)] @3xl:justify-between">
    <div className="flex flex-col items-start gap-3">
      <CaseTag>{tag}</CaseTag>
      {heading}
    </div>
    <div className="flex flex-col gap-4 text-article">{children}</div>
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
