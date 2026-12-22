import { Reveal } from "@/components/ui/Reveal";
import type { ChartColor, SurveyChartContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type SurveyChartProps = SurveyChartContent;

const BAR_COLORS: Record<ChartColor, string> = {
  coral: "bg-chart-coral",
  purple: "bg-chart-purple",
  light: "bg-chart-light",
  orange: "bg-chart-orange",
  yellow: "bg-chart-yellow",
  blue: "bg-chart-blue",
  muted: "bg-chart-muted",
};

/** Horizontal bars. The most popular answer fills the whole track. */
export const SurveyChart = ({
  question,
  note,
  unit,
  answers,
}: SurveyChartProps) => {
  const maxValue = Math.max(...answers.map(({ value }) => value));

  return (
    <Reveal className="flex h-full flex-col gap-3.5 rounded-content bg-surface-chart px-6 pt-5.5 pb-6 text-ink-inverse">
      <div className="flex flex-col gap-0.5">
        <h4 className="text-body-lg font-semibold">{question}</h4>
        {note && <p className="text-caption text-ink-tertiary">{note}</p>}
      </div>
      <ul className="flex flex-col gap-3.5">
        {answers.map(({ label, value, color }) => (
          <li key={label} className="flex flex-col gap-1.5">
            <p className="flex justify-between gap-4 text-body-sm">
              <span className="text-chart-label">{label}</span>
              <span className="font-semibold">
                {value}
                {unit}
              </span>
            </p>
            <Reveal
              effect="fill"
              aria-hidden="true"
              className="h-2 overflow-hidden rounded-pill bg-chart-track"
            >
              <div
                className={classNames(
                  "h-full rounded-pill",
                  BAR_COLORS[color],
                )}
                style={{ width: `${(value / maxValue) * 100}%` }}
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </Reveal>
  );
};
