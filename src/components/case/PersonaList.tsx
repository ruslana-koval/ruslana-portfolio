import type { Persona, PersonaListTone } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PersonaListProps = Persona["lists"][number];

const TONES: Record<PersonaListTone, { card: string; dot: string }> = {
  pain: { card: "bg-surface-subtle text-ink-body", dot: "bg-pain" },
  goal: { card: "bg-surface-subtle text-ink-body", dot: "bg-accent-green" },
  neutral: { card: "bg-surface-subtle text-ink-body", dot: "bg-ink" },
  accent: { card: "bg-case-accent-surface text-ink", dot: "bg-tone-ink" },
};

export const PersonaList = ({ title, tone, items }: PersonaListProps) => (
  <div
    data-tone="lilac"
    className={classNames(
      "flex flex-col gap-3 rounded-3xl px-5 pt-4.5 pb-5",
      TONES[tone].card,
    )}
  >
    <h4 className="text-body-lg font-semibold text-ink">{title}</h4>
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-body">
          <span
            aria-hidden="true"
            className={classNames(
              "mt-1.5 size-2 shrink-0 rounded-pill",
              TONES[tone].dot,
            )}
          />
          {item}
        </li>
      ))}
    </ul>
  </div>
);
