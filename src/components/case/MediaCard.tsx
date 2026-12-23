import Image from "next/image";
import { CaseTag, type CaseTagVariant } from "@/components/case/CaseTag";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { Reveal } from "@/components/ui/Reveal";
import type { CaptionedImage } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type MediaCardProps = {
  image: CaptionedImage["image"];
  tag?: CaptionedImage["tag"];
  /** For images on white, where the card edge would disappear. */
  hasBorder?: boolean;
  /** Inside another card: a smaller radius that follows the outer one. */
  isInset?: boolean;
  /** Long tag on a narrow card. */
  isTagTight?: boolean;
  /** Smallest tag, for the name of a screen. */
  isTagCaption?: boolean;
  /** For a picture that is unclear without its tag, like a heatmap. */
  isTagAlwaysVisible?: boolean;
  tagVariant?: CaseTagVariant;
  className?: string;
};

const SIZES = "(min-width: 1280px) 480px, (min-width: 768px) 50vw, 100vw";

/** Rounded picture or video with its caption in a glass tag. */
export const MediaCard = ({
  image,
  tag,
  hasBorder = false,
  isInset = false,
  isTagTight = false,
  isTagCaption = false,
  isTagAlwaysVisible = false,
  tagVariant,
  className,
}: MediaCardProps) => {
  const { video, ...still } = image;

  return (
    <Reveal
      as="figure"
      isStatic={isInset}
      className={classNames(
        "relative overflow-hidden bg-surface-subtle",
        isInset ? "rounded-content" : "rounded-cover",
        hasBorder && "border border-line",
        className,
      )}
    >
      {video ? (
        <CoverVideo video={video} image={still} sizes={SIZES} />
      ) : (
        <Image
          {...still}
          alt={still.alt}
          sizes={SIZES}
          className="size-full object-cover"
        />
      )}
      {tag && (
        <figcaption
          className={classNames(
            "absolute",
            isTagTight
              ? "inset-x-2 bottom-3.5"
              : "inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6",
          )}
        >
          <CaseTag
            isSmall={isTagTight}
            isCaption={isTagCaption}
            isAlwaysVisible={isTagAlwaysVisible}
            variant={tagVariant}
          >
            {tag}
          </CaseTag>
        </figcaption>
      )}
    </Reveal>
  );
};
