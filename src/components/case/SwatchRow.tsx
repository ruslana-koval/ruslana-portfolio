import { Reveal } from "@/components/ui/Reveal";
import type { DesignSystemContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type SwatchRowProps = {
  swatches: DesignSystemContent["swatches"];
};

/** Colour tokens. On wide screens the pills overlap like a fan of samples. */
export const SwatchRow = ({ swatches }: SwatchRowProps) => (
  <ul className="flex flex-col gap-2 @2xl:flex-row @2xl:gap-0">
    {swatches.map(({ name, value, isDark }) => (
      <Reveal
        as="li"
        key={name}
        style={{ backgroundColor: value }}
        className={classNames(
          "flex h-21.5 flex-col justify-center gap-1 rounded-cover px-7 text-caption @2xl:flex-1 @2xl:shadow-swatch @2xl:not-first:-ml-12 @2xl:first:max-w-36",
          isDark ? "text-ink-inverse" : "text-ink",
        )}
      >
        <span className="whitespace-nowrap">{name}</span>
        <span>{value}</span>
      </Reveal>
    ))}
  </ul>
);
