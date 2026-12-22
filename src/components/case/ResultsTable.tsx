import { Reveal } from "@/components/ui/Reveal";
import type { ResultsTableContent } from "@/content/cases/types";

type ResultsTableProps = ResultsTableContent;

const CELL = "px-2 first:pl-5 last:pr-5";

/** Scrolls sideways on narrow screens; the wrapper takes focus for that. */
export const ResultsTable = ({ caption, columns, rows }: ResultsTableProps) => (
  <Reveal
    role="region"
    aria-label={caption}
    tabIndex={0}
    className="relative overflow-x-auto rounded-cover bg-surface-subtle"
  >
    <table className="w-full min-w-2xl table-fixed text-left text-body">
      <caption className="sr-only">{caption}</caption>
      <colgroup>
        <col className="w-[26%] @3xl:w-[36%]" />
        <col className="w-[13%] @3xl:w-[9%]" />
        <col className="w-[13%] @3xl:w-[9%]" />
        <col className="w-[15%] @3xl:w-[10%]" />
        <col />
      </colgroup>
      <thead className="align-top text-body-lg text-ink-muted">
        <tr>
          {Object.entries(columns).map(([key, label]) => (
            <th
              key={key}
              scope="col"
              className={`${CELL} py-3.5 font-normal`}
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {rows.map(({ task, success, time, misclicks, observation }) => (
          <tr key={task}>
            <th scope="row" className={`${CELL} py-4 font-semibold`}>
              {task}
            </th>
            <td className={`${CELL} py-4 font-semibold text-success`}>
              {success}
            </td>
            <td className={`${CELL} py-4`}>{time}</td>
            <td className={`${CELL} py-4 font-semibold text-ink-muted`}>
              {misclicks}
            </td>
            <td className={`${CELL} py-4 text-ink-muted`}>{observation}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Reveal>
);
