import Image from "next/image";
import { PhoneFrame } from "@/components/case/PhoneFrame";
import { StepBadge } from "@/components/case/StepBadge";
import { Reveal } from "@/components/ui/Reveal";
import type { FlowStep } from "@/content/cases/types";

type BookingStepProps = FlowStep & {
  index: number;
};

/** Phone with a numbered card and a note next to it. */
export const BookingStep = ({ title, text, image, index }: BookingStepProps) => (
  <Reveal as="li" className="flex gap-4">
    <PhoneFrame className="w-44 shrink-0">
      <Image {...image} alt={image.alt} sizes="176px" className="size-full" />
    </PhoneFrame>
    <div className="flex min-w-0 flex-col justify-between gap-6">
      <StepBadge title={title} index={index} />
      <p className="text-body font-medium">{text}</p>
    </div>
  </Reveal>
);
