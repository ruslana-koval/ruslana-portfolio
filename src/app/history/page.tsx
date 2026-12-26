import { CvLink } from "@/components/cv/CvLink";
import { HistorySection } from "@/components/history/HistorySection";
import { ContentCard } from "@/components/layout/ContentCard";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button, getButtonClasses } from "@/components/ui/Button";
import { HISTORY_LISTS, HISTORY_PAGE } from "@/content/history";
import { CONTACT_PATH } from "@/content/site";
import { getPageMetadata } from "@/lib/page-metadata";

const { eyebrow, titleLines, intro, resumeLabel, contactLabel } = HISTORY_PAGE;

export const metadata = getPageMetadata({
  title: "History — Ruslana, Product Designer",
  description: intro,
  path: "/history",
});

export default function HistoryPage() {
  return (
    <ContentCard>
      <div className="flex flex-col gap-14">
        <PageIntro
          eyebrow={eyebrow}
          title={
            <>
              {titleLines[0]} <br />
              {titleLines[1]}
            </>
          }
          text={intro}
        >
          <div className="flex flex-wrap gap-2.5 pt-3">
            <CvLink className={getButtonClasses("primary")}>
              {resumeLabel}
            </CvLink>
            <Button variant="secondary" href={CONTACT_PATH}>
              {contactLabel}
            </Button>
          </div>
        </PageIntro>
        {HISTORY_LISTS.map((list) => (
          <HistorySection key={list.title} {...list} />
        ))}
      </div>
    </ContentCard>
  );
}
