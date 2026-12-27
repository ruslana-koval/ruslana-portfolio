import { AboutIntro } from "@/components/about/AboutIntro";
import { BeyondWorkSection } from "@/components/about/BeyondWorkSection";
import { ChipsSection } from "@/components/about/ChipsSection";
import { EducationSection } from "@/components/about/EducationSection";
import { LanguagesSection } from "@/components/about/LanguagesSection";
import { ServicesSection } from "@/components/about/ServicesSection";
import { ContentCard } from "@/components/layout/ContentCard";
import { SKILLS, TOOLS } from "@/content/about";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata({
  name: "About",
  description:
    "About Ruslana Koval, a product designer with a background in graphic design: skills, tools, education and life beyond work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentCard>
      <div className="@container flex flex-col gap-14 sm:gap-24">
        <AboutIntro />
        <ServicesSection />
        <ChipsSection {...SKILLS} />
        <ChipsSection {...TOOLS} />
        <EducationSection />
        <LanguagesSection />
        <BeyondWorkSection />
      </div>
    </ContentCard>
  );
}
