import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { MediaCard } from "@/components/case/MediaCard";
import { SectionHeader } from "@/components/case/SectionHeader";
import { TaskList } from "@/components/case/TaskList";
import { Reveal } from "@/components/ui/Reveal";
import type { FirstVersionContent } from "@/content/cases/types";

type FirstVersionSectionProps = FirstVersionContent;

export const FirstVersionSection = ({
  intro,
  wireframes,
  tag,
  title,
  text,
  tasks,
}: FirstVersionSectionProps) => (
  <CaseSection navId="testing" className="gap-8 @3xl:gap-10.5">
    <SectionHeader {...intro} />
    <div className="grid gap-8 @3xl:grid-cols-[minmax(0,474fr)_minmax(0,468fr)] @3xl:gap-10">
      <MediaCard {...wireframes} className="aspect-[474/463]" />
      <Reveal className="flex flex-col justify-between gap-8">
        <div className="flex flex-col items-start gap-3">
          <CaseTag>{tag}</CaseTag>
          <h3 className="text-h3">{title}</h3>
          <p className="text-body-lg text-ink-muted">{text}</p>
        </div>
        <TaskList tasks={tasks} />
      </Reveal>
    </div>
  </CaseSection>
);
