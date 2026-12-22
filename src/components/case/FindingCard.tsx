import Image from "next/image";
import { CaseTag } from "@/components/case/CaseTag";
import { Spark } from "@/components/case/Spark";
import { Reveal } from "@/components/ui/Reveal";
import type { Finding, FindingLayout } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type FindingCardProps = Finding;

const CARD_LAYOUTS: Record<FindingLayout, string> = {
  wide: "@xl:col-span-2 @xl:flex-row",
  small: "",
  tall: "@xl:col-span-2 @4xl:col-span-1 @4xl:col-start-3 @4xl:row-span-2 @4xl:row-start-1",
};

/** Pictures are placed inside a box of a fixed size, so they never drift. */
const ART_LAYOUTS: Record<FindingLayout, string> = {
  wide: "h-85 w-80 origin-bottom @max-sm:scale-90",
  small: "h-51 w-78",
  tall: "h-138 w-79",
};

export const FindingCard = ({
  tone,
  layout,
  tag,
  title,
  text,
  hasHorizon = false,
  art,
  sparks = [],
  hasCornerSpark = false,
}: FindingCardProps) => (
  <Reveal
    as="li"
    data-tone={tone}
    className={classNames(
      "relative flex flex-col justify-between overflow-hidden rounded-cover bg-tone-surface",
      CARD_LAYOUTS[layout],
    )}
  >
    {hasHorizon && (
      <div
        aria-hidden="true"
        className="absolute -bottom-47 left-1/2 h-105 w-[177%] -translate-x-1/2 rounded-[50%] bg-tone-horizon"
      />
    )}
    {hasCornerSpark && <Spark className="top-6 right-5 text-lg" />}
    <div
      className={classNames(
        "relative flex flex-col items-start gap-3 pt-5 pl-6 @sm:pl-7",
        layout === "wide" ? "@max-xl:pr-6" : "pr-6",
      )}
    >
      <CaseTag>{tag}</CaseTag>
      <h3 className="max-w-70 text-finding text-tone-ink">{title}</h3>
      <p className="max-w-70 text-body-lg text-ink-body">{text}</p>
    </div>
    <div
      className={classNames("relative shrink-0 self-center", ART_LAYOUTS[layout])}
    >
      {art.map(({ image, className }) => (
        <Image
          key={image.src}
          {...image}
          alt={image.alt}
          sizes="332px"
          className={classNames("absolute max-w-none", className)}
        />
      ))}
      {sparks.map((className) => (
        <Spark key={className} className={className} />
      ))}
    </div>
  </Reveal>
);
