import { BookingList } from "@/components/case/BookingList";
import { BookingLoop } from "@/components/case/BookingLoop";
import { BookingStage } from "@/components/case/BookingStage";
import { CaseSection } from "@/components/case/CaseSection";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { BookingFlowContent } from "@/content/cases/types";

type BookingFlowSectionProps = BookingFlowContent;

/**
 * Live booking: follows the scroll from tablets up, plays by itself on phones
 * and turns into a plain list without motion. CSS shows one of the three.
 */
export const BookingFlowSection = ({
  intro,
  steps,
}: BookingFlowSectionProps) => (
  <CaseSection className="gap-10 @3xl:mt-26">
    <PosterHeader {...intro} />
    <BookingStage steps={steps} className="max-md:hidden motion-reduce:hidden" />
    <BookingLoop steps={steps} className="md:hidden motion-reduce:hidden" />
    <BookingList steps={steps} className="motion-safe:hidden" />
  </CaseSection>
);
