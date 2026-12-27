"use client";

import { useState } from "react";
import { ExperimentCard } from "@/components/experiments/ExperimentCard";
import { ExperimentDialog } from "@/components/experiments/ExperimentDialog";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import {
  EXPERIMENT_FILTERS,
  EXPERIMENTS_PAGE,
  getExperiments,
  HAS_EXPERIMENT_FILTERS,
  type Experiment,
  type ExperimentFilter,
} from "@/content/experiments";
import { classNames } from "@/lib/class-names";
import { useGridTransition } from "@/lib/use-grid-transition";

// The first row can be on screen before scrolling.
const EAGER_CARD_COUNT = 2;

type ExperimentsGalleryProps = {
  filter: ExperimentFilter;
  onFilterChange?: (filter: ExperimentFilter) => void;
};

const ignoreChange = () => undefined;

export const ExperimentsGallery = ({
  filter,
  onFilterChange = ignoreChange,
}: ExperimentsGalleryProps) => {
  const [opened, setOpened] = useState<Experiment | null>(null);
  const gridRef = useGridTransition<HTMLUListElement>(filter);
  const experiments = getExperiments(filter);
  const { filterLabel, empty } = EXPERIMENTS_PAGE;

  return (
    <div className="flex flex-col gap-10">
      {HAS_EXPERIMENT_FILTERS && (
        <div>
          <SegmentedControl
            label={filterLabel}
            options={EXPERIMENT_FILTERS}
            value={filter}
            onChange={onFilterChange}
            variant="plain"
          />
        </div>
      )}
      <p role="status" className="sr-only">
        {experiments.length}{" "}
        {experiments.length === 1 ? "experiment" : "experiments"} shown
      </p>
      <div>
        <ul
          ref={gridRef}
          // Dense: a later small card fills the gap beside a wide one.
          className="relative grid grid-flow-dense gap-3 md:grid-cols-2 xl:grid-cols-3"
        >
          {experiments.map((experiment, index) => (
            <Reveal
              as="li"
              key={experiment.slug}
              id={experiment.slug}
              data-grid-item={experiment.slug}
              className={classNames(
                "scroll-mt-4",
                experiment.size === "large" && "md:col-span-2",
              )}
            >
              <ExperimentCard
                experiment={experiment}
                isEager={index < EAGER_CARD_COUNT}
                onOpen={() => setOpened(experiment)}
              />
            </Reveal>
          ))}
        </ul>
        {experiments.length === 0 && (
          <div className="flex min-h-80 flex-col items-center justify-center gap-2 rounded-card border border-line px-5 text-center">
            <h2 className="text-card-title">{empty.title}</h2>
            <p className="text-body text-ink-secondary">{empty.text}</p>
            <Button
              variant="secondary"
              className="mt-3"
              onClick={() => onFilterChange("all")}
            >
              {empty.showAllLabel}
            </Button>
          </div>
        )}
      </div>
      {opened && (
        <ExperimentDialog experiment={opened} onClose={() => setOpened(null)} />
      )}
    </div>
  );
};
