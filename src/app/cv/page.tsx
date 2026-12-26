import { CvBar } from "@/components/cv/CvBar";
import { CvSheet } from "@/components/cv/CvSheet";
import { ContentCard } from "@/components/layout/ContentCard";
import { PROFILE } from "@/content/site";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata({
  title: "Resume — Ruslana, Product Designer",
  description: `CV of ${PROFILE.fullName}, product designer.`,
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
