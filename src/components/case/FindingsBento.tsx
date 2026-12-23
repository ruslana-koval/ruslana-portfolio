import { FindingCard } from "@/components/case/FindingCard";
import type { Finding } from "@/content/cases/types";

type FindingsBentoProps = {
  findings: Finding[];
};

/** One column, then two, then the full bento with a tall card on the right. */
export const FindingsBento = ({ findings }: FindingsBentoProps) => (
  <ul className="grid grid-cols-1 gap-4 @xl:grid-cols-2 @4xl:grid-cols-3 @4xl:grid-rows-[19.625rem_27.25rem]">
    {findings.map((finding) => (
      <FindingCard key={finding.title} {...finding} />
    ))}
  </ul>
);
