import Image from "next/image";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { HeroPosterContent } from "@/content/cases/types";

type HeroPosterProps = HeroPosterContent & { caption: string };

/**
 * Giant name behind a device, with two captions in front. Sizes follow the
 * width of the hero, so the name and the device always overlap the same way.
 */
export const HeroPoster = ({
  wordmark,
  device,
  title,
  meta,
  caption,
}: HeroPosterProps) => (
  <>
    <p
      aria-hidden="true"
      className="absolute inset-x-0 top-[17%] text-center font-oswald text-[18cqw] leading-none font-bold tracking-tight text-case-accent/87 sm:top-[12.6%]"
    >
      {wordmark}
    </p>
    <Image
      {...device}
      alt={device.alt}
      preload
      sizes="(min-width: 1440px) 548px, 100vw"
      className="absolute bottom-0 left-1/2 w-full max-w-none -translate-x-1/2 sm:w-[49.3cqw]"
    />
    <figcaption className="absolute inset-x-4 bottom-4 flex flex-col items-start gap-2 @3xl:inset-x-9 @3xl:bottom-[9.2%] @3xl:flex-row @3xl:items-end @3xl:justify-between">
      <GlassCaption className="@max-md:px-3 @max-md:text-caption">
        {caption}
      </GlassCaption>
      <span className="flex max-w-full flex-col @3xl:w-72.5 gap-4 rounded-3xl border border-glass-dark-rim bg-glass-caption px-4.75 py-4.5 text-ink-inverse backdrop-blur-caption">
        <span className="text-statement leading-tight font-bold whitespace-pre-line">{title}</span>
        <span className="text-caption text-on-cover-meta">{meta}</span>
      </span>
    </figcaption>
  </>
);
