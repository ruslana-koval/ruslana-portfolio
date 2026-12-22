import type { CSSProperties } from "react";
import { PhotoTile } from "@/components/about/PhotoTile";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { BEYOND_WORK, CLOUD_PHOTOS, type CloudPhoto } from "@/content/about";

/** Width of the cloud in Figma. Tiles keep their relative place in it. */
const CLOUD_WIDTH = 972;

const hasFile = (photo: CloudPhoto): photo is CloudPhoto & { file: string } =>
  photo.file !== null;

const getPlacement = ({ x, y, width }: CloudPhoto) =>
  ({
    "--x": `${(x / CLOUD_WIDTH) * 100}%`,
    "--y": `${y}px`,
    "--width": `${width}px`,
  }) as CSSProperties;

/** Text with photos floating around it; on narrow screens they sit below. */
export const BeyondWorkSection = () => (
  <section
    aria-labelledby="beyond-work-title"
    className="relative flex flex-col gap-8 @3xl:h-170 @3xl:justify-center"
  >
    <Reveal className="relative z-10 mx-auto flex max-w-110 flex-col items-center gap-4 text-center">
      <h2
        id="beyond-work-title"
        className="max-w-min text-display-2xl @3xl:text-cloud"
      >
        {BEYOND_WORK.title}
      </h2>
      <p className="max-w-105 text-body-lg leading-row">{BEYOND_WORK.text}</p>
      <ul className="flex flex-wrap justify-center gap-2">
        {BEYOND_WORK.chips.map((chip) => (
          <li key={chip} className="flex">
            <Chip size="compact">{chip}</Chip>
          </li>
        ))}
      </ul>
    </Reveal>
    <ul className="grid grid-cols-3 items-center gap-4 @3xl:contents">
      {CLOUD_PHOTOS.filter(hasFile).map((photo) => (
        <Reveal
          as="li"
          key={photo.file}
          className="group @3xl:absolute @3xl:top-(--y) @3xl:left-(--x) @3xl:w-(--width)"
          style={getPlacement(photo)}
        >
          <PhotoTile photo={photo} />
        </Reveal>
      ))}
    </ul>
  </section>
);
