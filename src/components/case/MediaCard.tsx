import Image from "next/image";
import { CaseTag } from "@/components/case/CaseTag";
import type { CaptionedImage } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type MediaCardProps = CaptionedImage & {
  /** For images on white, where the card edge would disappear. */
  hasBorder?: boolean;
  className?: string;
};

/** Rounded picture with its caption in a glass tag. */
export const MediaCard = ({
  image,
  tag,
  hasBorder = false,
  className,
}: MediaCardProps) => (
  <figure
    className={classNames(
      "relative overflow-hidden rounded-cover bg-surface-subtle",
      hasBorder && "border border-line",
      className,
    )}
  >
    <Image
      {...image}
      alt={image.alt}
      sizes="(min-width: 1280px) 480px, (min-width: 768px) 50vw, 100vw"
      className="size-full object-cover"
    />
    <figcaption className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
      <CaseTag>{tag}</CaseTag>
    </figcaption>
  </figure>
);
