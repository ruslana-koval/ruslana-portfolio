import { CaseTag } from "@/components/case/CaseTag";
import { Reveal } from "@/components/ui/Reveal";
import type { GuidelineSwatch } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { formatOrdinal } from "@/lib/format-ordinal";

type GuidelineSwatchesProps = { swatches: GuidelineSwatch[] };

/** Numbered colour samples in one unbroken row. */
export const GuidelineSwatches = ({ swatches }: GuidelineSwatchesProps) => (
  <ul className="relative grid grid-cols-2 @3xl:grid-cols-5">
    {swatches.map(({ name, value, isDark }, index) => (
      <Reveal
        as="li"
        key={name}
        style={{ backgroundColor: value }}
        className={classNames(
          "flex h-48 flex-col justify-between p-4 last:odd:col-span-2 @3xl:h-[29.5cqw] @3xl:p-[1.7cqw] @3xl:last:odd:col-span-1",
          isDark ? "text-ink-inverse" : "text-ink",
        )}
      >
        <CaseTag variant="outline" isSmall isInherited>
          {formatOrdinal(index)}
        </CaseTag>
        <div className="flex flex-col gap-2">
          <p className="text-h3 font-medium @3xl:text-quote-lg">{name}</p>
          <p className="text-badge font-bold tracking-wider">{value}</p>
        </div>
      </Reveal>
    ))}
  </ul>
);
