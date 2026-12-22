import Image from "next/image";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { Reveal } from "@/components/ui/Reveal";
import type { PhoneShot } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PhoneFigureProps = PhoneShot & {
  /** Short name of the screen, centred under the phone. */
  isCaptionCentred?: boolean;
  /** Puts the caption in a glass pill, centred under the phone. */
  isCaptionGlass?: boolean;
};

/** App screen in a phone, with a label above and a caption below. */
export const PhoneFigure = ({
  image,
  label,
  caption,
  isCaptionCentred = false,
  isCaptionGlass = false,
}: PhoneFigureProps) => (
  <Reveal as="figure" className={classNames(
      "mx-auto flex w-full flex-col",
      isCaptionGlass ? "max-w-74.5" : "max-w-72.5",
    )}>
    {label && (
      <p className="mb-3.5 font-mono text-body-sm text-case-accent">{label}</p>
    )}
    <Image {...image} alt={image.alt} sizes="298px" className="w-full" />
    <figcaption
      className={classNames(
        isCaptionGlass ? "mt-6 flex justify-center" : "mt-3.5",
        isCaptionCentred
          ? "text-center text-caption font-medium"
          : "text-body leading-normal text-ink-muted",
      )}
    >
      {isCaptionGlass ? (
        <GlassCaption isLight>{caption}</GlassCaption>
      ) : (
        caption
      )}
    </figcaption>
  </Reveal>
);
