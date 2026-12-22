import { CaseTag } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { TestingContent } from "@/content/cases/types";

type TakeawayCardProps = TestingContent["takeaways"];

export const TakeawayCard = ({ tag, items }: TakeawayCardProps) => (
  <Reveal className="flex flex-col gap-5 rounded-cover bg-ink p-6 text-ink-inverse sm:p-7">
    <CaseTag>{tag}</CaseTag>
    <ul className="grid gap-6 @2xl:grid-cols-3 @2xl:gap-8">
      {items.map(({ title, text }) => (
        <li key={title} className="flex flex-col gap-1.5">
          <h3 className="text-heading-sm">{title}</h3>
          <p className="text-body text-ink-tertiary">{text}</p>
        </li>
      ))}
    </ul>
  </Reveal>
);
