import Image from "next/image";
import type { FlowStep } from "@/content/cases/types";
import type { TapPhase } from "@/lib/booking-timeline";
import { classNames } from "@/lib/class-names";

type BookingScreenProps = Pick<FlowStep, "image" | "tap"> & {
  phase: TapPhase;
  className?: string;
};

const toPercent = (part: number, whole: number) => `${(part / whole) * 100}%`;

const SHAPES = {
  button: "rounded-pill",
  chip: "rounded-control",
  card: "rounded-card",
};

/** App screen. The pressed element gets darker, the Pay button also loads. */
export const BookingScreen = ({
  image,
  tap,
  phase,
  className,
}: BookingScreenProps) => {
  const isPressed = phase === "press" || phase === "wait";

  return (
    <div className={classNames("absolute inset-0", className)}>
      <Image {...image} alt={image.alt} sizes="340px" className="size-full" />
      {tap && (
        <div
          aria-hidden="true"
          style={{
            left: toPercent(tap.x, image.width),
            top: toPercent(tap.y, image.height),
            width: toPercent(tap.width, image.width),
            height: toPercent(tap.height, image.height),
          }}
          className={classNames(
            "absolute overflow-hidden",
            SHAPES[tap.shape],
          )}
        >
          <span
            className={classNames(
              "absolute inset-0 bg-black/30 transition-opacity duration-hover",
              !isPressed && "opacity-0",
            )}
          />
          {tap.isLoading && (
            <span
              className={classNames(
                "absolute inset-0 grid place-items-center bg-case-accent transition-opacity duration-hover",
                phase !== "wait" && "opacity-0",
              )}
            >
              <span className="size-5 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
            </span>
          )}
        </div>
      )}
    </div>
  );
};
