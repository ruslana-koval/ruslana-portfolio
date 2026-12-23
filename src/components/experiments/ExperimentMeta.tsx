import type { Experiment } from "@/content/experiments";

type ExperimentMetaProps = Pick<Experiment, "tags" | "year">;

export const ExperimentMeta = ({ tags, year }: ExperimentMetaProps) => (
  <p className="flex items-center gap-2">
    <span className="rounded-pill bg-surface-tag px-2.5 py-1 text-caption font-medium">
      {tags.join(" · ")}
    </span>
    <span className="text-body-sm text-ink-secondary">{year}</span>
  </p>
);
