import { CaseTag } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { GuidelineContent } from "@/content/cases/types";

type GuidelineTypefaceProps = GuidelineContent["typeface"] & {
  eyebrow: string[];
};

/** Giant specimen with the weights, and the main size with the font name. */
export const GuidelineTypeface = ({
  eyebrow: [topic, ...details],
  tag,
  specimen,
  weights,
  size,
  name,
}: GuidelineTypefaceProps) => (
  <div className="relative grid @3xl:min-h-[42.2cqw] @3xl:grid-cols-2">
    <Reveal className="px-4 pt-10 @3xl:px-[1.7cqw] @3xl:pt-[4.2cqw]">
      <p className="text-badge leading-normal tracking-wider uppercase">
        <span className="block font-bold">{topic}</span>
        {details.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <CaseTag variant="outline" isSmall className="mt-8 @3xl:mt-[3.8cqw]">
        {tag}
      </CaseTag>
      <div className="mt-6 flex items-end @3xl:mt-[1.4cqw]">
        <p
          aria-hidden="true"
          className="-ml-[1cqw] text-[48cqw] leading-none tracking-tighter text-case-accent @3xl:text-[23.2cqw]"
        >
          {specimen}
        </p>
        <ul className="pb-[9cqw] text-body leading-tight tracking-tight @sm:text-h3 @sm:leading-none @3xl:pb-[5.6cqw]">
          {weights.map(({ label, value }) => (
            <li key={label} style={{ fontWeight: value }}>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
    <div className="pb-10 text-right">
      <div
        aria-hidden="true"
        className="hidden h-[4.6cqw] bg-case-ink @3xl:block"
      />
      <Reveal className="px-4 @3xl:px-[1.6cqw] @3xl:pt-[8.9cqw]">
        <p className="mr-[1cqw] text-[32cqw] leading-none font-black tracking-tighter text-case-accent-soft @3xl:text-[15.8cqw]">
          {size}
        </p>
        <p className="mt-4 text-persona font-bold @3xl:mt-[2.3cqw]">{name}</p>
      </Reveal>
    </div>
  </div>
);
