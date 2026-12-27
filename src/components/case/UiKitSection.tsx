import { CaseSection } from "@/components/case/CaseSection";
import { GlowCard } from "@/components/case/GlowCard";
import { MediaCard } from "@/components/case/MediaCard";
import { PosterHeader } from "@/components/case/PosterHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { SonoStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { formatOrdinal } from "@/lib/format-ordinal";

type UiKitSectionProps = SonoStudy["uiKit"];

/** Steps of the atomic method, the last one highlighted, then the library. */
export const UiKitSection = ({
  intro,
  steps,
  board,
  library,
}: UiKitSectionProps) => (
  <CaseSection id="ui-kit" className="gap-10">
    <PosterHeader {...intro} variant="quiet" />
    <ol className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
      {steps.map(({ title, text }, index) => {
        const isLast = index === steps.length - 1;

        return (
          <Reveal
            as="li"
            key={title}
            className={classNames(
              "flex flex-col gap-3 rounded-3xl border border-line-faint px-5.5 pt-6 pb-7",
              isLast ? "bg-case-accent text-canvas" : "bg-surface-subtle",
            )}
          >
            <p
              aria-hidden="true"
              className={classNames(
                "text-body-sm leading-tight font-medium tracking-caps",
                !isLast && "text-case-accent",
              )}
            >
              {formatOrdinal(index)}
            </p>
            <h3 className="text-cover-title leading-tight">{title}</h3>
            <p
              className={classNames(
                "text-body leading-normal",
                isLast ? "text-canvas/80" : "text-ink-muted",
              )}
            >
              {text}
            </p>
          </Reveal>
        );
      })}
    </ol>
    <div className="grid gap-3 @2xl:grid-cols-[minmax(0,474fr)_minmax(0,486fr)] @3xl:mt-26">
      <MediaCard
        image={board.image}
        tag={board.tag}
        tagVariant="dark"
        className="aspect-[1062/1064]"
      />
      <GlowCard {...library} className="min-h-80 gap-10 @3xl:gap-18" />
    </div>
  </CaseSection>
);
