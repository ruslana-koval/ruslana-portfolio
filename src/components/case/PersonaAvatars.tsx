import Image from "next/image";
import type { Persona } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PersonaAvatarsProps = {
  personas: Persona[];
  activeIndex: number;
  hint: string;
  onSelect: (index: number) => void;
};

export const PersonaAvatars = ({
  personas,
  activeIndex,
  hint,
  onSelect,
}: PersonaAvatarsProps) => (
  <div className="flex flex-wrap items-center gap-2">
    {personas.map(({ id, name, photo }, index) => {
      const isActive = index === activeIndex;

      return (
        <button
          key={id}
          type="button"
          aria-label={`Show ${name}`}
          aria-pressed={isActive}
          onClick={() => onSelect(index)}
          className={classNames(
            "size-11 cursor-pointer overflow-hidden rounded-pill border-[2.5px] transition duration-select ease-out motion-safe:active:scale-98 lg:size-10",
            isActive
              ? "border-case-accent-ring"
              : "border-transparent opacity-55 hover:opacity-100 focus-visible:opacity-100 active:opacity-80",
          )}
        >
          <Image
            {...photo}
            alt=""
            sizes="44px"
            className="size-full rounded-pill object-cover"
          />
        </button>
      );
    })}
    <p className="text-caption text-ink-muted">{hint}</p>
  </div>
);
