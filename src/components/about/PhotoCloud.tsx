"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { PhotoLightbox } from "@/components/about/PhotoLightbox";
import { PhotoTile } from "@/components/about/PhotoTile";
import { Reveal } from "@/components/ui/Reveal";
import { CLOUD_PHOTOS, type CloudPhoto, type VisiblePhoto } from "@/content/about";
import { CLOUD_WIDTH, placeOnSphere } from "@/lib/photo-sphere";
import { usePhotoSphere } from "@/lib/use-photo-sphere";

type PhotoCloudProps = {
  /** Text in the middle of the cloud. */
  children: ReactNode;
};

const VISIBLE_PHOTOS = CLOUD_PHOTOS.filter(
  (photo): photo is VisiblePhoto => photo.file !== null,
);

const getRestPlace = (photo: CloudPhoto) => placeOnSphere(photo, 0, 0);

const getStyle = (photo: CloudPhoto) => {
  const { opacity, blur, layer } = getRestPlace(photo);
  return {
    "--x": `${(photo.x / CLOUD_WIDTH) * 100}%`,
    "--y": `${photo.y}px`,
    "--width": `${photo.width}px`,
    "--shift-x": "0px",
    "--shift-y": "0px",
    "--fade": opacity,
    "--soften": `${blur}px`,
    zIndex: layer,
  } as CSSProperties;
};

/** Photos turn around the text; on narrow screens they are a grid below it. */
export const PhotoCloud = ({ children }: PhotoCloudProps) => {
  const { rootRef, listRef } = usePhotoSphere(VISIBLE_PHOTOS);
  const [opened, setOpened] = useState<{
    photo: VisiblePhoto;
    origin: DOMRect;
  } | null>(null);

  return (
    <div
      ref={rootRef}
      className="relative isolate flex flex-col gap-8 @3xl:h-170 @3xl:touch-pan-y @3xl:justify-center"
    >
      {children}
      <ul
        ref={listRef}
        className="grid grid-cols-3 items-center gap-4 @3xl:contents"
      >
        {VISIBLE_PHOTOS.map((photo) => (
          <Reveal
            as="li"
            key={photo.file}
            data-front={getRestPlace(photo).isFront ? "" : undefined}
            className="group/photo has-focus-visible:z-30! @3xl:absolute @3xl:top-(--y) @3xl:left-(--x) @3xl:w-(--width)"
            style={getStyle(photo)}
          >
            <PhotoTile
              photo={photo}
              onOpen={(event) =>
                setOpened({
                  photo,
                  origin: event.currentTarget.getBoundingClientRect(),
                })
              }
            />
          </Reveal>
        ))}
      </ul>
      {opened && (
        <PhotoLightbox {...opened} onClose={() => setOpened(null)} />
      )}
    </div>
  );
};
