import Image from "next/image";
import { CaseTag } from "@/components/case/CaseTag";
import { FULL_BLEED } from "@/components/layout/ContentCard";
import { Reveal } from "@/components/ui/Reveal";
import type { StoryContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type StoryPanelProps = StoryContent;

/** Text and picture side by side. The heading runs over the picture. */
export const StoryPanel = ({ tag, text, title, image }: StoryPanelProps) => (
  <Reveal
    className={classNames(
      FULL_BLEED,
      "relative isolate overflow-hidden rounded-cover bg-canvas @3xl:min-h-184.25",
    )}
  >
    <div className="flex flex-col gap-10 px-5 pt-10 pb-6 sm:px-10 @3xl:min-h-184.25 @3xl:justify-between @3xl:gap-16 @3xl:px-14 @3xl:pt-14 @3xl:pb-7">
      <div className="flex flex-col gap-4.75 @3xl:max-w-[46%]">
        <CaseTag variant="mono" isLarge>{tag}</CaseTag>
        <p className="text-lg leading-normal text-ink/90">{text}</p>
      </div>
      <h2 className="font-oswald text-impact-sm text-case-accent @3xl:-ml-3 @3xl:text-impact-lg @3xl:whitespace-nowrap">
        {title.map((line) => (
          <span key={line} className="block">
            {line}{" "}
          </span>
        ))}
      </h2>
    </div>
    <Image
      {...image}
      alt={image.alt}
      sizes="(min-width: 1440px) 572px, 100vw"
      className="-z-20 aspect-square w-full object-cover @3xl:absolute @3xl:inset-y-0 @3xl:right-0 @3xl:aspect-auto @3xl:h-full @3xl:w-1/2"
    />
    <span
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-scrim-bottom @max-3xl:hidden"
    />
  </Reveal>
);
