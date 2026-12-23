import { ExperimentMeta } from "@/components/experiments/ExperimentMeta";
import { ExperimentPicture } from "@/components/experiments/ExperimentPicture";
import { CARD_LIFT } from "@/components/ui/card-motion";
import type { Experiment } from "@/content/experiments";
import { classNames } from "@/lib/class-names";

const PICTURE_HEIGHTS: Record<Experiment["size"], string> = {
  large: "h-60 md:h-80",
  tall: "h-80",
  normal: "h-60",
};

const COLUMN_SIZES = "(min-width: 80rem) 320px, (min-width: 48rem) 45vw, 90vw";
const WIDE_SIZES = "(min-width: 80rem) 640px, 90vw";

type ExperimentCardProps = {
  experiment: Experiment;
  isEager: boolean;
  onOpen: () => void;
};

export const ExperimentCard = ({
  experiment,
  isEager,
  onOpen,
}: ExperimentCardProps) => {
  const { title, text, tags, year, media, size } = experiment;

  return (
    <article className="group relative h-full">
      <div className={classNames("h-full rounded-card", CARD_LIFT)}>
        <div className="relative flex h-full flex-col gap-3.5 rounded-card border border-line bg-surface px-2.5 pt-2.5 pb-4">
          <ExperimentPicture
            media={media}
            defaultFit="cover"
            sizes={size === "large" ? WIDE_SIZES : COLUMN_SIZES}
            isEager={isEager}
            className={classNames("shrink-0", PICTURE_HEIGHTS[size])}
          />
          <div className="flex flex-col gap-1.5 px-1.5">
            <ExperimentMeta tags={tags} year={year} />
            <h2 className="text-card-title">
              {/* The button covers the card, so a click anywhere opens it. */}
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={onOpen}
                className="text-left outline-none after:absolute after:inset-0 after:rounded-card after:outline-focus-ring focus-visible:after:outline-3"
              >
                {title}
              </button>
            </h2>
            <p className="line-clamp-2 text-body text-ink-secondary">{text}</p>
          </div>
        </div>
      </div>
    </article>
  );
};
