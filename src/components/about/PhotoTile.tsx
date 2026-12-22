import type { CSSProperties } from "react";
import Image from "next/image";
import type { CloudPhoto, PhotoDepth } from "@/content/about";
import { classNames } from "@/lib/class-names";

type PhotoTileProps = {
  photo: CloudPhoto & { file: string };
};

const IMAGE_FOLDER = "/images/about";

// Depth only makes sense in the cloud, so phones get plain sharp photos.
const DEPTHS: Record<PhotoDepth, string> = {
  front: "shadow-photo",
  near: "@3xl:opacity-85 @3xl:blur-depth-near",
  middle: "@3xl:opacity-60 @3xl:blur-depth-middle",
  far: "@3xl:opacity-35 @3xl:blur-depth-far",
};

/** Lifts and straightens on hover. The parent is the `group` and stays put. */
export const PhotoTile = ({ photo }: PhotoTileProps) => {
  const { file, alt, width, height, depth, rotation, focusY = 50 } = photo;

  return (
    <div
      className={classNames(
        "relative rotate-(--tilt) overflow-hidden rounded-photo transition-[translate,rotate] duration-lift ease-calm motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:rotate-0",
        DEPTHS[depth],
      )}
      style={
        {
          aspectRatio: `${width} / ${height}`,
          "--tilt": `${rotation}deg`,
        } as CSSProperties
      }
    >
      <Image
        src={`${IMAGE_FOLDER}/${file}`}
        alt={alt}
        fill
        sizes="(min-width: 1280px) 160px, 33vw"
        className="object-cover"
        style={{ objectPosition: `50% ${focusY}%` }}
      />
    </div>
  );
};
