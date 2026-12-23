import Image from "next/image";
import { CaseTag } from "@/components/case/CaseTag";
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
  wide: "mt-6 mb-10 h-53 w-56.5 @xl:my-13 @xl:mr-10.5",
  small: "h-51 w-78",
  tall: "mt-10 h-106 w-79",
};

export const FindingCard = ({
  layout,
  tag,
  title,
  text,
  art,
}: FindingCardProps) => (
  <Reveal
    as="li"
    className={classNames(
      "relative flex flex-col justify-between overflow-hidden rounded-cover bg-surface-subtle",
      CARD_LAYOUTS[layout],
    )}
  >
    <div
      className={classNames(
        "relative flex flex-col items-start gap-3 pt-5 pl-6 @sm:pl-7",
        layout === "wide" ? "@max-xl:pr-6" : "pr-6",
      )}
    >
      <CaseTag>{tag}</CaseTag>
      <h3 className="max-w-70 text-finding">{title}</h3>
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
    </div>
  </Reveal>
);
