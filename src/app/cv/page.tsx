import { CvActions } from "@/components/cv/CvActions";
import { CvDocument } from "@/components/cv/CvDocument";
import { ContentCard } from "@/components/layout/ContentCard";
import { PROFILE, RESUME } from "@/content/site";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata({
  title: "Resume — Ruslana, Product Designer",
  description: `CV of ${PROFILE.fullName}, product designer.`,
  path: "/cv",
});

export default function CvPage() {
  return (
    <ContentCard>
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-h2">{RESUME.title}</h1>
          <CvActions />
        </header>
        <CvDocument />
      </div>
    </ContentCard>
  );
}
