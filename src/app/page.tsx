import { HeroSection } from "@/components/home/HeroSection";
import { RecommendationsSection } from "@/components/home/RecommendationsSection";
import { WorkSection } from "@/components/home/WorkSection";
import { ContentCard } from "@/components/layout/ContentCard";

export default function HomePage() {
  return (
    <ContentCard>
      <div className="flex flex-col gap-14 sm:gap-22">
        <HeroSection />
        <WorkSection />
        <RecommendationsSection />
      </div>
    </ContentCard>
  );
}
