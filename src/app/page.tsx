import { HeroSection } from "@/components/home/HeroSection";
import { RecommendationsSection } from "@/components/home/RecommendationsSection";
import { WorkSection } from "@/components/home/WorkSection";
import { ContentCard } from "@/components/layout/ContentCard";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata({
  title: "Ruslana — Product Designer",
  description:
    "Portfolio of Ruslana Koval, a product designer from Irpin, Ukraine. SaaS, web and mobile case studies, from research to interface.",
  path: "/",
});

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
