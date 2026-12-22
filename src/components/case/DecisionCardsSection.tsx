import { CaseSection } from "@/components/case/CaseSection";
import { GlowCard } from "@/components/case/GlowCard";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { SonoStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type DecisionCardsSectionProps = SonoStudy["decisions"] & {
  className?: string;
};

export const DecisionCardsSection = ({
  intro,
  cards,
  className,
}: DecisionCardsSectionProps) => (
  // `relative` keeps the text above the glow of the previous section.
  <CaseSection className={classNames("relative gap-10", className)}>
    <PosterHeader {...intro} variant="quiet" />
    <ul className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
      {cards.map((card) => (
        <GlowCard
          as="li"
          key={card.title}
          {...card}
          isCompact
          className="min-h-52 @4xl:min-h-63"
        />
      ))}
    </ul>
  </CaseSection>
);
