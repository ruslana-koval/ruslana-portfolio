import { Suspense } from "react";
import { ExperimentsGallery } from "@/components/experiments/ExperimentsGallery";
import { FilteredExperiments } from "@/components/experiments/FilteredExperiments";
import { ContentCard } from "@/components/layout/ContentCard";
import { EXPERIMENTS_PAGE } from "@/content/experiments";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata({
  name: "Experiments",
  description:
    "Prototypes and small coded tools by product designer Ruslana Koval, made while learning vibe coding.",
  path: "/experiments",
});

export default function ExperimentsPage() {
  const { eyebrow, titleLines, intro } = EXPERIMENTS_PAGE;

  return (
    <ContentCard>
      <div className="flex flex-col gap-10">
        <header className="flex flex-col gap-4">
          <p className="text-body font-semibold">{eyebrow}</p>
          <h1 className="text-display-sm md:text-display-xl">
            {titleLines[0]} <br />
            {titleLines[1]}
          </h1>
          <p className="max-w-140 text-list leading-normal text-ink-secondary">
            {intro}
          </p>
        </header>
        {/* The filter is only known in the browser. Until then: everything. */}
        <Suspense fallback={<ExperimentsGallery filter="all" />}>
          <FilteredExperiments />
        </Suspense>
      </div>
    </ContentCard>
  );
}
