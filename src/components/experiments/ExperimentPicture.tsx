import Image from "next/image";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { ExperimentMedia } from "@/content/experiments";
import { classNames } from "@/lib/class-names";

type ExperimentPictureProps = {
  media: ExperimentMedia;
  /** Used when the entry does not set its own `fit`. */
  defaultFit: "cover" | "contain";
  sizes: string;
  isEager?: boolean;
  /** Sets the size of the frame. */
  className: string;
};

const BACKDROPS = {
  night: "bg-cover-backdrop",
  lilac: "bg-surface-lilac",
};

/** Video or image in a rounded frame. */
export const ExperimentPicture = ({
  media,
  defaultFit,
  sizes,
  isEager = false,
  className,
}: ExperimentPictureProps) => {
  const { type, src, poster, alt = "", backdrop = "night" } = media;
  const fit = media.fit ?? defaultFit;

  return (
    <div
      className={classNames(
        "relative overflow-clip rounded-photo",
        BACKDROPS[backdrop],
        className,
      )}
    >
      {type === "video" ? (
        <LoopVideo
          src={src}
          poster={poster}
          label={alt || undefined}
          className={classNames(
            "absolute inset-0 size-full",
            fit === "cover" ? "object-cover" : "object-contain",
          )}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={isEager ? "eager" : "lazy"}
          className={
            fit === "cover" ? "object-cover" : "object-contain pt-6 pb-2"
          }
        />
      )}
    </div>
  );
};
