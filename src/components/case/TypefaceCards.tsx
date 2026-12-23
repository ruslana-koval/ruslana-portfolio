import { Reveal } from "@/components/ui/Reveal";
import type { DesignSystemContent } from "@/content/cases/types";

type TypefaceCardsProps = DesignSystemContent["typeface"];

/**
 * Two posters about the typeface. Letters are sized in `cqw`, a share of the
 * card width, so the posters scale like pictures.
 */
export const TypefaceCards = ({
  eyebrow,
  title,
  titleAccent,
  name,
  weightsTitle,
  weights,
  glyphs,
  description,
  specimen,
}: TypefaceCardsProps) => (
  <div className="grid gap-3 @2xl:grid-cols-2">
    <Reveal className="@container rounded-cover bg-surface-panel text-ink-inverse">
      <div className="flex h-full flex-col justify-between gap-10 px-[8cqw] pt-[14cqw] pb-[11cqw]">
        <div className="flex flex-col gap-2">
          <p className="text-body text-on-cover-meta">{eyebrow}</p>
          <h3 className="text-poster">
            {title} <span className="text-case-accent-surface">{titleAccent}</span>
          </h3>
        </div>
        <div className="relative mt-20 @sm:mt-[10cqw]">
          <p className="-ml-[1cqw] text-[29cqw] leading-none tracking-tighter whitespace-nowrap">
            {name}
          </p>
          <div className="absolute -top-28 right-0 @sm:-top-[14cqw] flex flex-col gap-2.5 rounded-content border border-glass-dark-rim bg-glass-poster px-[7cqw] py-[5cqw] backdrop-blur-glass">
            <p className="text-h3 font-normal">{weightsTitle}</p>
            <ul className="text-caption leading-normal text-on-cover">
              {weights.map(({ label, value }) => (
                <li key={label} style={{ fontWeight: value }}>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-1 text-body-lg leading-normal break-all text-on-cover">
          {glyphs.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </Reveal>

    <Reveal className="@container relative aspect-[485/610] overflow-hidden rounded-cover bg-chart-light">
      <p className="mt-[10cqw] mr-[7cqw] ml-[25cqw] text-body-sm leading-normal">
        {description}
      </p>
      <p
        aria-hidden="true"
        className="absolute bottom-[4cqw] -left-[5cqw] text-[84cqw] leading-none font-medium tracking-tighter"
      >
        {specimen}
      </p>
    </Reveal>
  </div>
);
