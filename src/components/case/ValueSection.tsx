import { CaseSection } from "@/components/case/CaseSection";
import { GlowCard } from "@/components/case/GlowCard";
import { PosterHeader } from "@/components/case/PosterHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { SonoStudy } from "@/content/cases/types";

type ValueSectionProps = SonoStudy["value"];

/** Expected value for both sides, then the next steps on an accent panel. */
export const ValueSection = ({
  intro,
  cards,
  nextSteps,
}: ValueSectionProps) => (
  <CaseSection id="value" className="gap-10">
    <PosterHeader {...intro} variant="quiet" />
    <ul className="grid gap-4 @2xl:grid-cols-2">
      {cards.map((card) => (
        <GlowCard
          as="li"
          key={card.title}
          {...card}
          className="min-h-75 gap-24"
        />
      ))}
    </ul>
    <Reveal className="flex flex-col gap-6 rounded-content bg-case-accent px-6 pt-8 pb-9 text-canvas @3xl:px-8">
      <h3 className="text-body-sm leading-tight font-semibold tracking-caps">
        {nextSteps.title}
      </h3>
      <ul className="grid gap-8 @2xl:grid-cols-3">
        {nextSteps.items.map(({ title, text }) => (
          <li key={title} className="flex flex-col gap-2">
            <h4 className="text-cover-title leading-tight">{title}</h4>
            <p className="text-body-lg leading-normal text-canvas/80">{text}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  </CaseSection>
);
