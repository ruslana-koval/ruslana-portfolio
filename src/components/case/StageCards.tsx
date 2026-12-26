import { Reveal } from "@/components/ui/Reveal";
import type { ChatAuditContent } from "@/content/cases/types";
import { formatOrdinal } from "@/lib/format-ordinal";

type StageCardsProps = ChatAuditContent["stages"];

/** Numbered stages of a process, all in the same card. */
export const StageCards = ({ label, items }: StageCardsProps) => (
  <div className="flex flex-col gap-4">
    <Reveal>
      <h3 className="text-body text-ink-muted">{label}</h3>
    </Reveal>
    <ol className="grid gap-4 @lg:grid-cols-2 @3xl:grid-cols-3">
      {items.map(({ title, text }, index) => (
        <Reveal
          as="li"
          key={title}
          className="flex min-h-64 flex-col items-start justify-between rounded-cover border border-line-faint bg-surface-subtle px-7 pt-7 pb-9 max-md:min-h-56 max-md:p-5 @3xl:min-h-85"
        >
          <h4 className="rounded-pill bg-case-accent px-3.5 py-1.5 text-body-sm font-medium text-canvas">
            {title}
          </h4>
          <div className="flex flex-col gap-6.5 px-1 max-md:gap-4 max-md:px-0">
            <p
              aria-hidden="true"
              className="font-oswald text-impact leading-none"
            >
              {formatOrdinal(index)}
            </p>
            <p className="text-body text-ink-muted @3xl:min-h-10">{text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  </div>
);
