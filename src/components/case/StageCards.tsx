import { Reveal } from "@/components/ui/Reveal";
import type { ChatAuditContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";
import { formatOrdinal } from "@/lib/format-ordinal";

type StageCardsProps = ChatAuditContent["stages"];

/** Numbered stages of a process. The first card is highlighted. */
export const StageCards = ({ label, items }: StageCardsProps) => (
  <div className="flex flex-col gap-4">
    <Reveal>
      <h3 className="text-body text-ink-muted">{label}</h3>
    </Reveal>
    <ol className="grid gap-4 @lg:grid-cols-2 @3xl:grid-cols-3">
      {items.map(({ title, text }, index) => {
        const isFirst = index === 0;

        return (
          <Reveal
            as="li"
            key={title}
            className={classNames(
              "flex min-h-64 flex-col items-start justify-between rounded-cover px-7 pt-7 pb-9 @3xl:min-h-85",
              isFirst
                ? "bg-case-ember"
                : "border border-line-faint bg-surface-subtle",
            )}
          >
            <h4 className="rounded-pill bg-case-accent px-3.5 py-1.5 text-body-sm font-medium text-canvas">
              {title}
            </h4>
            <div className="flex flex-col gap-6.5 px-1">
              <p
                aria-hidden="true"
                className="font-oswald text-impact leading-none"
              >
                {formatOrdinal(index)}
              </p>
              <p
                className={classNames(
                  "text-body @3xl:min-h-10",
                  !isFirst && "text-ink-muted",
                )}
              >
                {text}
              </p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  </div>
);
