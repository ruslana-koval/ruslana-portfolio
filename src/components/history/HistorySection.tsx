import { HistoryRow } from "@/components/history/HistoryRow";
import { Reveal } from "@/components/ui/Reveal";
import type { HistoryList } from "@/content/history";

export const HistorySection = ({ title, items }: HistoryList) => (
  <section>
    <Reveal className="flex flex-col gap-3.5">
      <h2 className="text-title-sm text-ink-secondary">{title}</h2>
      <ul className="divide-y divide-line overflow-hidden rounded-card bg-surface-subtle">
        {items.map((item) => (
          <HistoryRow key={item.period} item={item} />
        ))}
      </ul>
    </Reveal>
  </section>
);
