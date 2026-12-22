import { Reveal } from "@/components/ui/Reveal";
import type { GuidelineSwatch } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type SwatchCardsProps = { swatches: GuidelineSwatch[] };

/** Tall colour cards. The values need `jetbrainsMono` on a parent element. */
export const SwatchCards = ({ swatches }: SwatchCardsProps) => (
  <ul className="grid grid-cols-2 gap-3 @3xl:grid-cols-4">
    {swatches.map(({ name, value, isDark }) => (
      <Reveal
        as="li"
        key={name}
        style={{ backgroundColor: value }}
        className={classNames(
          "flex h-48 flex-col justify-end gap-4 rounded-content border border-glass-dark-rim px-4.5 py-4 @3xl:h-87.5",
          isDark ? "text-ink-inverse" : "text-canvas",
        )}
      >
        <p className="text-body-lg font-medium">{name}</p>
        <p className="font-mono text-body-sm">{value}</p>
      </Reveal>
    ))}
  </ul>
);
