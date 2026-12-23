import { CaseSection } from "@/components/case/CaseSection";
import { FeatureCard } from "@/components/case/FeatureCard";
import type { FeatureCardContent } from "@/content/cases/types";

type FeatureCardsSectionProps = { cards: FeatureCardContent[] };

export const FeatureCardsSection = ({ cards }: FeatureCardsSectionProps) => (
  <CaseSection>
    <ul className="grid gap-4 @2xl:grid-cols-2">
      {cards.map((card) => (
        <FeatureCard key={card.title} {...card} />
      ))}
    </ul>
  </CaseSection>
);
