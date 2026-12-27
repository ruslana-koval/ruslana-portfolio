import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { CharacterCarousel } from "@/components/case/CharacterCarousel";
import { Reveal } from "@/components/ui/Reveal";
import type { CharacterContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CharacterSectionProps = CharacterContent;

export const CharacterSection = ({
  tag,
  greeting,
  name,
  lead,
  story,
  colors,
  ...carousel
}: CharacterSectionProps) => (
  <CaseSection>
    {/* `clip`, because the browser can still scroll a `hidden` box sideways. */}
    <Reveal className="@container flex flex-col items-center gap-7 overflow-hidden supports-[overflow:clip]:overflow-clip rounded-cover bg-surface-chart pt-14 pb-12 text-ink-inverse">
      <div className="flex flex-col items-center gap-3 px-3 text-center">
        <CaseTag>{tag}</CaseTag>
        <h2 className="text-display sm:text-display-2xl">
          {greeting} <span className="text-case-accent">{name}</span>
        </h2>
      </div>
      <p className="max-w-152 px-6 text-center text-base text-on-cover-meta">
        {lead}
      </p>

      <CharacterCarousel {...carousel} />

      <div className="flex w-full flex-col gap-8 px-6 pt-4 @3xl:flex-row @3xl:items-center @3xl:gap-12 @3xl:px-14">
        <p className="max-w-117.5 text-base leading-relaxed">{story}</p>
        <ul className="flex shrink-0 gap-3">
          {colors.map(({ value, isDark }) => (
            <li
              key={value}
              data-tone="lilac"
              style={{ backgroundColor: value }}
              className={classNames(
                "flex size-22 items-center justify-center rounded-3xl text-body font-semibold shadow-case-tile",
                isDark ? "text-ink-inverse" : "text-tone-ink",
              )}
            >
              {value}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  </CaseSection>
);
