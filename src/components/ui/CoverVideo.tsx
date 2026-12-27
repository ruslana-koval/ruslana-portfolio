import Image from "next/image";
import type { CSSProperties } from "react";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { LoopVideoSource, Region } from "@/content/media";

type CoverVideoProps = {
  video: LoopVideoSource;
  /** Still picture. Used when the video is only the screen of a device. */
  image: { src: string; alt: string; width: number; height: number };
  sizes: string;
  loading?: "eager" | "lazy";
  /** Point of the picture, in percent of its width, that phones centre on. */
  phoneCenter?: number;
};

const FULL: Region = { x: 0, y: 0, width: 100, height: 100 };

const toPercent = (value: number) => `${value}%`;

const toBox = ({ x, y, width, height }: Region): CSSProperties => ({
  left: toPercent(x),
  top: toPercent(y),
  width: toPercent(width),
  height: toPercent(height),
});

/** Enlarges the video, so that only `crop` stays inside its box. */
const toCroppedBox = ({ x, y, width, height }: Region) =>
  toBox({
    x: (-x / width) * 100,
    y: (-y / height) * 100,
    width: (100 / width) * 100,
    height: (100 / height) * 100,
  });

/** Fills its positioned parent like `object-fit: cover`. */
export const CoverVideo = ({
  video,
  image,
  sizes,
  loading,
  phoneCenter = 50,
}: CoverVideoProps) => {
  const { src, phoneSrc, poster, screen } = video;

  if (!screen) {
    return (
      <>
        {/* Not the `poster` attribute: that has one size for every screen. */}
        <Image
          src={poster}
          alt=""
          fill
          sizes={sizes}
          loading={loading}
          fetchPriority={loading === "eager" ? "high" : undefined}
          className="object-cover"
        />
        <LoopVideo
          src={src}
          phoneSrc={phoneSrc}
          hasBackdrop
          label={image.alt || undefined}
          className="absolute inset-0 size-full object-cover"
        />
      </>
    );
  }

  const ratio = image.width / image.height;

  return (
    <span className="absolute inset-0 block overflow-hidden [container-type:size]">
      {/* Covers the parent as one piece, so the screen stays on the device. */}
      <span
        className="absolute top-1/2 left-1/2 block -translate-1/2 max-md:-translate-x-(--phone-center)"
        // The extra pixel hides a gap at the edge when sizes are rounded.
        style={
          {
            "--phone-center": toPercent(phoneCenter),
            width: `calc(max(100cqw, ${100 * ratio}cqh) + 1px)`,
            aspectRatio: ratio,
          } as CSSProperties
        }
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          loading={loading}
        />
        <span
          className="absolute block overflow-hidden"
          style={{
            ...toBox(screen),
            borderRadius: screen.radius,
            clipPath: screen.clipPath,
            mask: screen.mask && `url("${screen.mask}") 0 0 / 100% 100%`,
          }}
        >
          <LoopVideo
            src={src}
            poster={poster}
            className="absolute max-w-none object-fill"
            style={{
              ...toCroppedBox(screen.crop ?? FULL),
              rotate: screen.rotation ? `${screen.rotation}deg` : undefined,
            }}
          />
        </span>
      </span>
    </span>
  );
};
