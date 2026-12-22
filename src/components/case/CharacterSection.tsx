import Image from "next/image";
import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { CharacterStage } from "@/components/case/CharacterStage";
import { Reveal } from "@/components/ui/Reveal";
import type { CharacterContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CharacterSectionProps = CharacterContent;

/** The colour tiles lie loosely, each at its own angle and height. */
const TILE_PLACEMENTS = [
  "mt-7.5 rotate-12",
  "-rotate-8",
  "mt-10.5 rotate-6",
];

export const CharacterSection = ({
  tag,
  greeting,
  name,
  paragraphs,
  colors,
  triggers,
  pickerLabel,
  states,
}: CharacterSectionProps) => (
  <CaseSection className="gap-4">
    <Reveal className="grid grid-cols-1 gap-12 overflow-hidden rounded-cover bg-surface-chart px-6 py-7 text-ink-inverse sm:px-10 @3xl:grid-cols-[minmax(0,29.5rem)_minmax(0,1fr)] @3xl:gap-6 @4xl:px-14">
      <div className="flex flex-col items-start">
        <CaseTag>{tag}</CaseTag>
        <h2 className="mt-3 text-display-xl sm:text-display-2xl">
          {greeting} <span className="text-case-accent">{name}</span>
        </h2>
        <div className="mt-8 flex flex-col gap-7.5 text-base leading-relaxed @3xl:mt-14">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-12 -ml-2 flex gap-2.5 @3xl:mt-15">
          {colors.map(({ value, isDark }, index) => (
            <li
              key={value}
              data-tone="lilac"
              style={{ backgroundColor: value }}
              className={classNames(
                "flex size-22 items-center justify-center rounded-3xl text-body font-semibold shadow-case-tile sm:size-24",
                isDark ? "text-ink-inverse" : "text-tone-ink",
                TILE_PLACEMENTS[index % TILE_PLACEMENTS.length],
              )}
            >
              {value}
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap gap-1.5">
          {triggers.map((trigger) => (
            <li
              key={trigger}
              className="rounded-pill bg-surface/90 px-3.25 py-1.5 text-body-sm text-ink-body"
            >
              {trigger}
            </li>
          ))}
        </ul>
      </div>
      <CharacterStage label={pickerLabel} states={states} />
    </Reveal>

    <ul className="grid grid-cols-2 gap-3 @2xl:grid-cols-5">
      {states.map(({ id, tone, title, text, image }) => (
        <Reveal
          as="li"
          key={id}
          data-tone={tone}
          className="group flex flex-col items-center gap-2.5 rounded-3xl bg-tone-surface px-2 py-4 text-center @max-2xl:last:col-span-2"
        >
          <Image
            {...image}
            alt={image.alt}
            sizes="110px"
            className="h-50 w-auto origin-bottom transition duration-lift ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-2"
          />
          <h3 className="text-body font-semibold">{title}</h3>
          <p className="text-caption text-ink-body">{text}</p>
        </Reveal>
      ))}
    </ul>
  </CaseSection>
);
