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
  /** Wider than half of the page: loads a larger picture. */
  isWide?: boolean;
  className?: string;
  imageClassName?: string;
};

/*
 * Two columns on wide screens. Around 1024px the sidebar takes its place, so
 * the cards stand one under another there, as on phones.
 */
const COLUMN_SIZES =
  "(min-width: 1080px) 480px, (min-width: 1024px) 65vw, (min-width: 810px) 50vw, 100vw";
const WIDE_SIZES = "(min-width: 1080px) 640px, 100vw";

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
  isWide = false,
  className,
  imageClassName,
}: MediaCardProps) => {
  const sizes = isWide ? WIDE_SIZES : COLUMN_SIZES;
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
        <CoverVideo video={video} image={still} sizes={sizes} />
      ) : (
        <Image
          {...still}
          alt={still.alt}
          sizes={sizes}
          className={classNames("size-full object-cover", imageClassName)}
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
