import { CaseTag } from "@/components/case/CaseTag";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { InsightsContent } from "@/content/cases/types";

type DecisionPanelProps = InsightsContent["decisions"];

export const DecisionPanel = ({ tag, items }: DecisionPanelProps) => (
  <Reveal className="flex flex-col gap-6 rounded-content bg-surface-subtle p-6 pb-8 sm:p-7 sm:pb-8">
    <CaseTag>{tag}</CaseTag>
    <ul className="grid gap-8 @2xl:grid-cols-3 @2xl:gap-7">
      {items.map(({ icon, label, title, text }) => (
        <li key={label} className="flex flex-col gap-2.5">
          <span className="mb-3.5 flex size-11 items-center justify-center rounded-pill bg-case-accent text-ink-inverse shadow-case-accent">
            <Icon name={icon} className="size-4.5" />
          </span>
          <p className="text-body-sm leading-tight font-medium">
            {label}
          </p>
          <h3 className="text-card-title leading-snug tracking-normal">{title}</h3>
          <p className="text-body leading-normal text-ink-muted">{text}</p>
        </li>
      ))}
    </ul>
  </Reveal>
);
