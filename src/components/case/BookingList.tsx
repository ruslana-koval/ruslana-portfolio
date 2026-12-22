import Image from "next/image";
import { BookingStepText } from "@/components/case/BookingStepText";
import { PhoneFrame } from "@/components/case/PhoneFrame";
import type { FlowStep } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type BookingListProps = {
  steps: FlowStep[];
  className?: string;
};

/** All screens at once, for people who turned animation off. */
export const BookingList = ({ steps, className }: BookingListProps) => (
  <ol className={classNames("grid gap-10 @4xl:grid-cols-2", className)}>
    {steps.map(({ title, number, captions, image }, index) => (
      <li key={title} className="flex flex-col gap-6 sm:flex-row">
        <PhoneFrame className="w-44 shrink-0">
          <Image {...image} alt={image.alt} sizes="176px" className="size-full" />
        </PhoneFrame>
        <BookingStepText
          title={title}
          number={number}
          captions={captions}
          isFirst={index === 0}
        />
      </li>
    ))}
  </ol>
);
