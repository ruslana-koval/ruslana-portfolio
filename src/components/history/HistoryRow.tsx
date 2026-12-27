import type { HistoryAccent, HistoryItem } from "@/content/history";
import { classNames } from "@/lib/class-names";

type HistoryRowProps = { item: HistoryItem };

const ACCENTS: Record<HistoryAccent, string> = {
  blue: "bg-accent-blue-deep",
  orange: "bg-accent-orange-deep",
  indigo: "bg-accent-indigo",
};

export const HistoryRow = ({ item }: HistoryRowProps) => {
  const { initials, accent, title, place, description, period } = item;

  return (
    <li className="flex gap-4 px-5.25 py-4.75">
      <span
        aria-hidden="true"
        className={classNames(
          "flex size-9.5 shrink-0 items-center justify-center rounded-tile text-body-sm font-semibold text-ink-inverse",
          ACCENTS[accent],
        )}
      >
        {initials}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-title-sm">{title}</h3>
          <p className="mt-px text-body text-ink-secondary">{place}</p>
          {description && (
            <p className="mt-2.5 text-body-lg text-pretty">{description}</p>
          )}
        </div>
        <p className="shrink-0 text-body text-ink-secondary">{period}</p>
      </div>
    </li>
  );
};
