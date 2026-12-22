import { BookingList } from "@/components/case/BookingList";
import { BookingStage } from "@/components/case/BookingStage";
import { CaseSection } from "@/components/case/CaseSection";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { BookingFlowContent } from "@/content/cases/types";

type BookingFlowSectionProps = BookingFlowContent;

/** Pinned stage from tablets up; plain list on phones and without motion. */
export const BookingFlowSection = ({
  intro,
  steps,
  payment,
}: BookingFlowSectionProps) => (
  <CaseSection className="gap-10 @3xl:mt-26">
    <PosterHeader {...intro} />
    <BookingStage
      steps={steps}
      payment={payment}
      className="max-md:hidden motion-reduce:hidden"
    />
    <BookingList
      steps={steps}
      payment={payment}
      className="md:motion-safe:hidden"
    />
  </CaseSection>
);
