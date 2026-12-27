import { CvBar } from "@/components/cv/CvBar";
import { CvSheet } from "@/components/cv/CvSheet";
import { ContentCard } from "@/components/layout/ContentCard";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata({
  name: "CV",
  description:
    "CV of Ruslana Koval, product designer: experience with SaaS, web and mobile products, skills and education. Read it online or download the PDF.",
  path: "/cv",
});

export default function CvPage() {
  return (
    <ContentCard>
      <div className="mx-auto flex max-w-sheet flex-col gap-6">
        <CvBar />
        <CvSheet className="sm:border sm:border-line sm:p-12 sm:shadow-glass-panel" />
      </div>
    </ContentCard>
  );
}
