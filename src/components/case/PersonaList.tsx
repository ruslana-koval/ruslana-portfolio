import type { Persona } from "@/content/cases/types";

type PersonaListProps = Persona["lists"][number];

export const PersonaList = ({ title, items }: PersonaListProps) => (
  <div
    className="flex flex-col gap-3 rounded-3xl bg-surface-subtle px-5 pt-4.5 pb-5 text-ink-body"
  >
    <h4 className="text-body-lg font-semibold text-ink">{title}</h4>
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-body leading-row">
          <span
            aria-hidden="true"
            className="mt-1.5 size-2 shrink-0 rounded-pill bg-ink-body"
          />
          {item}
        </li>
      ))}
    </ul>
  </div>
);
