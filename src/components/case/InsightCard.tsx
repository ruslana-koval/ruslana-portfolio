import { CaseTag } from "@/components/case/CaseTag";
import type { InsightsContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type InsightCardProps = InsightsContent["stats"][number];

/** One number, what it means and where it comes from. */
export const InsightCard = ({ value, lead, text, source }: InsightCardProps) => (
  <li className="flex flex-col gap-3 rounded-content bg-surface-subtle p-5 pt-5.5 @3xl:min-h-69.25">
    <p className="text-stat-lg">{value}</p>
    <p
      className={classNames(
        "text-body leading-normal",
        lead ? "text-ink-muted" : "text-ink-body",
      )}
    >
      {lead && <strong className="font-medium text-ink">{lead} </strong>}
      {text}
    </p>
    <CaseTag className="mt-auto pt-3">{source}</CaseTag>
  </li>
);
