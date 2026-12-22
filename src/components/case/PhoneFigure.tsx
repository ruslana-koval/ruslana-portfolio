import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { PhoneShot } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PhoneFigureProps = PhoneShot & {
  /** Short name of the screen, centred under the phone. */
  isCaptionCentred?: boolean;
};

/** App screen in a phone, with a label above and a caption below. */
export const PhoneFigure = ({
  image,
  label,
  caption,
  isCaptionCentred = false,
}: PhoneFigureProps) => (
  <Reveal as="figure" className="mx-auto flex w-full max-w-72.5 flex-col">
    {label && (
      <p className="mb-3.5 font-mono text-body-sm text-case-accent">{label}</p>
    )}
    <Image {...image} alt={image.alt} sizes="290px" className="w-full" />
    <figcaption
      className={classNames(
        "mt-3.5",
        isCaptionCentred
          ? "text-center text-caption font-medium"
          : "text-body leading-normal text-ink-muted",
      )}
    >
      {caption}
    </figcaption>
  </Reveal>
);
