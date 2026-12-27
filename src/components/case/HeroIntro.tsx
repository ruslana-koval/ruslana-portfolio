import Image from "next/image";
import { ANCHOR_OFFSET } from "@/components/case/CaseSection";
import { Glow } from "@/components/case/Glow";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { Reveal } from "@/components/ui/Reveal";
import type { HeroIntroContent, HeroNote } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type HeroIntroProps = HeroIntroContent;

const SIZES = "(min-width: 1440px) 1086px, (min-width: 640px) 100vw, 150vw";

/** Places on the picture where the notes do not cover the device. */
const NOTE_POSITIONS: Record<HeroNote["position"], string> = {
  left: "@5xl:top-[56.8%] @5xl:left-[3.7%]",
  "top-right": "@5xl:top-[14.9%] @5xl:right-[2.9%]",
  "bottom-right": "@5xl:top-[70.1%] @5xl:right-[11.2%]",
};

/**
 * Page title on a warm glow, then the picture with glass notes. On narrow
 * screens the notes stand under the picture, so the device stays visible.
 */
export const HeroIntro = ({
  image,
  meta,
  title,
  titleFaded,
  lead,
  notes,
}: HeroIntroProps) => (
  <section
    id="overview"
    data-nav-section="overview"
    data-scheme="dark"
    className={classNames(
      ANCHOR_OFFSET,
      "@container relative isolate overflow-hidden rounded-content",
    )}
  >
    <Glow className="-top-65 left-[33.5%] h-175 w-225 bg-case-ember/55 blur-glow-lg" />
    <Glow className="top-10 left-[67%] h-125 w-150 bg-case-accent/30 blur-glow-lg" />

    <div className="flex flex-col px-3 pt-23 max-md:pt-6 @3xl:px-6 @3xl:pt-25">
      <dl className="flex justify-between gap-4 px-2 @3xl:px-0">
        {meta.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-caption text-on-cover">{label}</dt>
            <dd className="text-body leading-tight font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 px-2 pt-10 pb-12 @3xl:grid-cols-[minmax(0,38.75rem)_minmax(0,23.75rem)] @3xl:justify-between @3xl:gap-9.5 @3xl:px-6 @3xl:pb-29">
        <h1 className="text-display @3xl:text-display-2xl @5xl:text-hero">
          {title} <span className="block text-ink-faded">{titleFaded}</span>
        </h1>
        <p className="text-lead leading-snug text-on-cover @3xl:pt-3">{lead}</p>
      </div>

      <div className="relative">
        <div className="relative aspect-4/5 overflow-hidden rounded-content bg-surface-panel @xl:aspect-[1086/740] @3xl:rounded-4xl">
          {image.video ? (
            <CoverVideo
              video={image.video}
              image={image}
              sizes={SIZES}
              loading="eager"
            />
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes={SIZES}
              className="object-cover"
            />
          )}
        </div>
        <ul className="mt-3 grid gap-3 @2xl:grid-cols-3 @5xl:mt-0 @5xl:block">
          {notes.map(({ position, title: noteTitle, text }) => (
            <Reveal
              as="li"
              key={noteTitle}
              className={classNames(
                "flex flex-col gap-2 rounded-panel border border-glass-dark-rim bg-glass-poster px-5 pt-4 pb-4.5 backdrop-blur-cover @5xl:absolute @5xl:w-65.5",
                NOTE_POSITIONS[position],
              )}
            >
              <h2 className="text-button tracking-wider">
                {noteTitle}
              </h2>
              <p className="text-body-sm leading-normal text-on-cover">
                {text}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
