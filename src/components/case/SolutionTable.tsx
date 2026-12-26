import { Reveal } from "@/components/ui/Reveal";
import type { SolutionTableContent } from "@/content/cases/types";

type SolutionTableProps = SolutionTableContent;

const CELL =
  "max-md:block md:px-2.5 md:py-3.75 md:first:pl-5.5 md:last:pr-5.5";

/**
 * On phones every row is a card. The roles keep it a table for screen readers,
 * because `display` removes the built-in ones. On small tablets it scrolls
 * sideways; the wrapper takes focus for that.
 */
export const SolutionTable = ({ caption, columns, rows }: SolutionTableProps) => (
  <Reveal
    role="region"
    aria-label={caption}
    tabIndex={0}
    className="relative rounded-cover md:overflow-x-auto md:border md:border-line-night md:bg-surface-subtle"
  >
    <table
      role="table"
      className="w-full table-fixed text-left text-body-lg max-md:block md:min-w-2xl"
    >
      <caption className="sr-only">{caption}</caption>
      <colgroup className="max-md:hidden">
        <col className="w-[31.5%]" />
        <col className="w-[45.5%]" />
        <col />
      </colgroup>
      <thead
        role="rowgroup"
        className="font-mono text-caption text-ink-body max-md:sr-only"
      >
        <tr role="row">
          {Object.entries(columns).map(([key, label]) => (
            <th
              key={key}
              role="columnheader"
              scope="col"
              className={`${CELL} font-normal`}
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody
        role="rowgroup"
        className="align-top text-ink-body max-md:flex max-md:flex-col max-md:gap-3"
      >
        {rows.map(({ problem, solution, screen }) => (
          <tr
            key={problem}
            role="row"
            className="border-line-night max-md:flex max-md:flex-col max-md:gap-2 max-md:rounded-content max-md:border max-md:bg-surface-subtle max-md:p-5 md:border-t"
          >
            <th
              role="rowheader"
              scope="row"
              className={`${CELL} font-normal max-md:text-ink-muted`}
            >
              {problem}
            </th>
            <td
              role="cell"
              className={`${CELL} font-medium text-ink max-md:font-bold`}
            >
              {solution}
            </td>
            <td
              role="cell"
              className={`${CELL} max-md:font-mono max-md:text-caption`}
            >
              {screen}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Reveal>
);
