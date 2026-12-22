import Image from "next/image";
import { BookingStep } from "@/components/case/BookingStep";
import { CaseTag } from "@/components/case/CaseTag";
import { PhoneFrame } from "@/components/case/PhoneFrame";
import { Reveal } from "@/components/ui/Reveal";
import type { BookingFlowContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type BookingListProps = Pick<BookingFlowContent, "steps" | "payment"> & {
  className?: string;
};

/** The booking as a plain list: on phones and with reduced motion. */
export const BookingList = ({ steps, payment, className }: BookingListProps) => (
  <ol
    className={classNames(
      "grid gap-10 md:grid-cols-2 @4xl:grid-cols-3",
      className,
    )}
  >
    {steps.map((step, index) => (
      <BookingStep key={step.title} {...step} index={index} />
    ))}
    <Reveal
      as="li"
      className="flex flex-col gap-6 md:col-span-full md:flex-row md:items-center md:gap-10"
    >
      <PhoneFrame className="w-44 shrink-0">
        <Image
          {...payment.image}
          alt={payment.image.alt}
          sizes="176px"
          className="size-full"
        />
      </PhoneFrame>
      <div className="flex max-w-140 flex-col gap-4">
        <CaseTag variant="mono">{payment.title}</CaseTag>
        {payment.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-list leading-normal text-ink/90">
            {paragraph}
          </p>
        ))}
      </div>
    </Reveal>
  </ol>
);
