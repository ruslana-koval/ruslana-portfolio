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
  persona: { context, statement, lists },
  isActive,
}: PersonaDetailsProps) => (
  <div
    className={classNames(
      "col-start-1 row-start-1 flex-col gap-3.5 transition-[opacity,visibility,translate] duration-select ease-out starting:opacity-0 motion-safe:starting:translate-x-2",
      isActive ? "flex" : "invisible opacity-0 motion-safe:translate-x-2 @max-3xl:hidden @3xl:flex",
    )}
  >
    <p className="text-body text-ink-muted">{context}</p>
    <p className="text-statement">{statement}</p>
    <div className="grid flex-1 gap-x-3 gap-y-3.5 @md:grid-cols-2 @3xl:grid-rows-[auto_1fr]">
      {lists.map((list) => (
        <PersonaList key={list.title} {...list} />
      ))}
    </div>
  </div>
);
