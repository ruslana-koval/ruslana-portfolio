import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import type { ChatAuditContent } from "@/content/cases/types";

type StatRowProps = {
  stats: ChatAuditContent["stats"];
};

/** Numbers in one row under a thin line. */
export const StatRow = ({ stats }: StatRowProps) => (
  <Reveal className="border-t border-line-faint pt-5">
    <ul className="grid gap-x-4 gap-y-8 @sm:grid-cols-2 @3xl:grid-cols-4">
      {stats.map(({ value, caption }) => (
        <li key={value} className="flex flex-col gap-2">
          <p className="text-[2.5rem] leading-tight font-medium tracking-tight">
            <CountUp value={value} />
          </p>
          <p className="max-w-56.75 text-body-sm text-ink-muted">{caption}</p>
        </li>
      ))}
    </ul>
  </Reveal>
);
