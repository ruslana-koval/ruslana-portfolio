import { CaseSection } from "@/components/case/CaseSection";
import {
  PosterHeader,
  type PosterHeaderVariant,
} from "@/components/case/PosterHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseSectionId, NumberedCardsContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { formatOrdinal } from "@/lib/format-ordinal";

type NumberedCardsSectionProps = NumberedCardsContent & {
  id?: CaseSectionId;
  className?: string;
  variant?: PosterHeaderVariant;
  /** See `PosterHeader`. */
  isTextOnTop?: boolean;
};

export const NumberedCardsSection = ({
  intro,
  cards,
  id,
  className,
  variant,
  isTextOnTop,
}: NumberedCardsSectionProps) => (
  <CaseSection id={id} className={classNames("gap-10", className)}>
    <PosterHeader {...intro} variant={variant} isTextOnTop={isTextOnTop} />
    <ol className="grid gap-4 @2xl:grid-cols-3">
      {cards.map(({ title, text }, index) => (
        <Reveal
          as="li"
          key={title}
          className="flex flex-col gap-3.5 rounded-content border border-line-faint bg-surface-subtle p-7"
        >
          <p
            aria-hidden="true"
            className={classNames(
              "leading-none text-case-accent",
              variant === "quiet"
                ? "font-anton text-display font-normal tracking-normal"
                : "font-oswald text-impact-sm",
            )}
          >
            {formatOrdinal(index)}
          </p>
          <h3 className="text-cover-title">{title}</h3>
          <p className="text-body-lg leading-normal text-ink-muted">{text}</p>
        </Reveal>
      ))}
    </ol>
  </CaseSection>
);
