import Image from "next/image";
import { ACTIVE_LENS } from "@/components/ui/active-lens";
import type { SummaryContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type MascotNoteProps = NonNullable<SummaryContent["mascot"]>;

/** Mascot leaning over the card below, with a speech bubble behind it. */
export const MascotNote = ({ image, greeting, message }: MascotNoteProps) => (
  <div className="relative flex flex-col items-center gap-4 @3xl:items-end @3xl:pr-10 @4xl:pr-34.5">
    <div
      className={classNames(
        ACTIVE_LENS,
        "flex flex-col gap-0.75 rounded-3xl px-5.75 py-5.5 @3xl:absolute @3xl:top-11 @3xl:left-0 @3xl:w-83.75 @4xl:right-126 @4xl:left-auto",
      )}
    >
      <p className="text-heading-sm">{greeting}</p>
      <p className="text-body text-ink-muted">{message}</p>
    </div>
    {/* The pointing hand overlaps the top of the card. */}
    <Image
      {...image}
      alt={image.alt}
      sizes="380px"
      className="relative z-10 -mb-11 w-64 @3xl:-mb-16 @3xl:w-95"
    />
  </div>
);
