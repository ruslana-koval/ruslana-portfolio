import Image from "next/image";
import { RichText } from "@/components/case/RichText";
import { FULL_BLEED, SIDE_PADDING } from "@/components/layout/ContentCard";
import { Reveal } from "@/components/ui/Reveal";
import type { StatementContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type StatementPanelProps = StatementContent;

/** One sentence about the product over a darkened picture. */
export const StatementPanel = ({
  background,
  logo,
  parts,
}: StatementPanelProps) => (
  <Reveal
    className={classNames(
      FULL_BLEED,
      SIDE_PADDING,
      "relative isolate flex min-h-120 flex-col gap-20 overflow-hidden rounded-cover py-10 @3xl:min-h-177 @3xl:gap-34.5 @3xl:py-26",
    )}
  >
    <Image
      src={background.src}
      alt={background.alt}
      fill
      sizes="(min-width: 1440px) 1144px, 100vw"
      className="-z-20 object-cover"
    />
    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim" />
    <Image {...logo} alt={logo.alt} />
    <p className="text-center text-display-sm @3xl:text-headline">
      <RichText parts={parts} imageClassName="h-[1.2em] w-[2.9em]" />
    </p>
  </Reveal>
);
