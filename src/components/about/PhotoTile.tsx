import type { CSSProperties, MouseEvent } from "react";
import Image from "next/image";
import type { VisiblePhoto } from "@/content/about";

type PhotoTileProps = {
  photo: VisiblePhoto;
  onOpen: (event: MouseEvent<HTMLButtonElement>) => void;
};

export const PHOTO_FOLDER = "/images/about";

/**
 * Opens the photo. Lifts and straightens on hover; the button itself stays
 * put. The parent is a `group/photo` and sets the place in the cloud.
 */
export const PhotoTile = ({ photo, onOpen }: PhotoTileProps) => {
  const { file, alt, width, height, rotation, focusY = 50 } = photo;

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className="group/tile block w-full cursor-pointer rounded-photo @3xl:translate-x-(--shift-x) @3xl:translate-y-(--shift-y) @3xl:opacity-(--fade) @3xl:blur-(--soften) @3xl:hover:opacity-100 @3xl:hover:blur-none @3xl:focus-visible:opacity-100 @3xl:focus-visible:blur-none"
    >
      <span
        className="relative block rotate-(--tilt) overflow-hidden rounded-photo transition-[translate,rotate,scale,box-shadow] duration-lift ease-calm group-data-front/photo:shadow-photo motion-safe:group-hover/tile:-translate-y-1.5 motion-safe:group-hover/tile:rotate-0 motion-safe:group-active/tile:scale-98"
        style={
          {
            aspectRatio: `${width} / ${height}`,
            "--tilt": `${rotation}deg`,
          } as CSSProperties
        }
      >
        <Image
          src={`${PHOTO_FOLDER}/${file}`}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 160px, 33vw"
          className="object-cover"
          style={{ objectPosition: `50% ${focusY}%` }}
          draggable={false}
        />
      </span>
    </button>
  );
};
