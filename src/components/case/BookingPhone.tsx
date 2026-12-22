import { BookingScreen } from "@/components/case/BookingScreen";
import { PhoneFrame } from "@/components/case/PhoneFrame";
import { TapFinger } from "@/components/case/TapFinger";
import type { FlowStep } from "@/content/cases/types";
import type { BookingFrame } from "@/lib/booking-timeline";
import { classNames } from "@/lib/class-names";

type BookingPhoneProps = {
  steps: FlowStep[];
  frame: BookingFrame;
  className?: string;
};

/** Phone that shows one moment of the booking. */
export const BookingPhone = ({
  steps,
  frame,
  className,
}: BookingPhoneProps) => (
  <PhoneFrame className={className}>
    {steps.map(({ title, image, tap }, index) => (
      <BookingScreen
        key={title}
        image={image}
        tap={tap}
        phase={index === frame.step ? frame.phase : "rest"}
        className={classNames(
          "transition duration-step ease-out",
          index < frame.step && "-translate-x-6 opacity-0",
          index > frame.step && "translate-x-6 opacity-0",
        )}
      />
    ))}
    <TapFinger steps={steps} frame={frame} />
  </PhoneFrame>
);
