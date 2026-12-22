import { Reveal } from "@/components/ui/Reveal";
import type { SolutionTableContent } from "@/content/cases/types";

type SolutionTableProps = SolutionTableContent;

const CELL = "px-2.5 py-3.75 first:pl-5.5 last:pr-5.5";

/** Scrolls sideways on narrow screens; the wrapper takes focus for that. */
export const SolutionTable = ({ caption, columns, rows }: SolutionTableProps) => (
  <Reveal
    role="region"
    aria-label={caption}
    tabIndex={0}
    className="relative overflow-x-auto rounded-cover border border-line-night bg-surface-subtle"
  >
    <table className="w-full min-w-2xl table-fixed text-left text-body-lg">
      <caption className="sr-only">{caption}</caption>
      <colgroup>
        <col className="w-[31.5%]" />
        <col className="w-[45.5%]" />
        <col />
      </colgroup>
      <thead className="font-mono text-caption text-ink-body">
        <tr>
          {Object.entries(columns).map(([key, label]) => (
            <th key={key} scope="col" className={`${CELL} font-normal`}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="align-top text-ink-body">
        {rows.map(({ problem, solution, screen }) => (
          <tr key={problem} className="border-t border-line-night">
            <th scope="row" className={`${CELL} font-normal`}>
              {problem}
            </th>
            <td className={`${CELL} font-medium text-ink`}>{solution}</td>
            <td className={CELL}>{screen}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Reveal>
);
