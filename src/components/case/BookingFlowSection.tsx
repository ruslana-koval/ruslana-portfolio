import Image from "next/image";
import { BookingStep } from "@/components/case/BookingStep";
import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { PosterHeader } from "@/components/case/PosterHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { BookingFlowContent } from "@/content/cases/types";

type BookingFlowSectionProps = BookingFlowContent;

export const BookingFlowSection = ({
  intro,
  steps,
  payment,
}: BookingFlowSectionProps) => (
  <CaseSection className="gap-14 @3xl:mt-26 @3xl:gap-34">
    <PosterHeader {...intro} />
    <ol className="grid gap-10 @2xl:grid-cols-2 @4xl:flex @4xl:flex-col @4xl:gap-0 @4xl:pr-8 @4xl:pl-16">
      {steps.map((step, index) => (
        <BookingStep key={step.title} {...step} index={index} />
      ))}
    </ol>
    <div className="grid items-center gap-10 @2xl:grid-cols-[18.25rem_minmax(0,35rem)] @2xl:justify-between">
      <Reveal className="mx-auto w-full max-w-73">
        <Image
          {...payment.image}
          alt={payment.image.alt}
          sizes="292px"
          className="w-full"
        />
      </Reveal>
      <Reveal className="flex flex-col gap-4.5">
        <CaseTag variant="mono">{payment.tag}</CaseTag>
        {payment.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-list leading-normal text-ink/90">
            {paragraph}
          </p>
        ))}
      </Reveal>
    </div>
  </CaseSection>
);
