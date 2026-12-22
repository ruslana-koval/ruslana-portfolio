import { PersonaList } from "@/components/case/PersonaList";
import type { Persona } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PersonaDetailsProps = {
  persona: Persona;
  isActive: boolean;
};

/**
 * On wide screens hidden personas keep their place, so the page does not jump.
 * On narrow ones they are removed: the profiles differ too much in height.
 */
export const PersonaDetails = ({
  persona: { context, statement, lists, note },
  isActive,
}: PersonaDetailsProps) => (
  <div
    className={classNames(
      "col-start-1 row-start-1 flex-col gap-3.5 transition-[opacity,visibility] duration-select ease-out starting:opacity-0",
      isActive ? "flex" : "invisible opacity-0 @max-3xl:hidden @3xl:flex",
    )}
  >
    <p className="text-body text-ink-muted">{context}</p>
    <p className="text-statement">{statement}</p>
    <div
      className={classNames(
        "grid flex-1 gap-x-3 gap-y-3.5 @md:grid-cols-2",
        note ? "@3xl:grid-rows-[1fr_auto]" : "@3xl:grid-rows-[auto_1fr]",
      )}
    >
      {lists.map((list) => (
        <PersonaList key={list.title} {...list} />
      ))}
      {note && (
        <div
          data-tone="lilac"
          className="flex flex-col gap-2.5 rounded-3xl bg-tone-surface px-6 pt-5 pb-5.5 @md:col-span-2"
        >
          <h4 className="text-body-lg font-semibold text-tone-ink">
            {note.title}
          </h4>
          <p className="text-body leading-normal text-ink-body">{note.text}</p>
        </div>
      )}
    </div>
  </div>
);
