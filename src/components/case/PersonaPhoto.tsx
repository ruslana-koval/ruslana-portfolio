import Image from "next/image";
import type { Persona } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PersonaPhotoProps = {
  personas: Persona[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

/** Front card of the photo stack. Click it to see the next persona. */
export const PersonaPhoto = ({
  personas,
  activeIndex,
  onSelect,
}: PersonaPhotoProps) => {
  const nextIndex = (activeIndex + 1) % personas.length;

  return (
    <div className="group relative aspect-[392/484]">
      <div
        data-tone="peach"
        className="absolute top-0 right-1 bottom-11 left-12 rounded-4xl bg-tone-surface transition duration-lift ease-out motion-safe:group-hover:translate-x-1"
      />
      <div
        data-tone="lilac"
        className="absolute top-3.5 right-2 bottom-7.5 left-6 rounded-4xl bg-tone-surface transition duration-lift ease-out motion-safe:group-hover:translate-x-0.5"
      />
      <button
        type="button"
        onClick={() => onSelect(nextIndex)}
        className="absolute top-7 right-5 bottom-0 left-0 cursor-pointer overflow-hidden rounded-4xl bg-surface-panel text-left transition duration-press ease-out motion-safe:active:scale-98"
      >
        {personas.map(({ id, label, name, role, photo }, index) => (
          <span
            key={id}
            aria-hidden={index !== activeIndex}
            className={classNames(
              "absolute inset-0 transition-opacity duration-select ease-out",
              index !== activeIndex && "opacity-0",
            )}
          >
            <Image
              {...photo}
              alt={photo.alt}
              sizes="372px"
              className="size-full object-cover"
            />
            <span className="absolute top-4 left-4 rounded-pill bg-surface/90 px-3 py-1.5 text-caption font-medium">
              {label}
            </span>
            <span className="absolute inset-x-0 bottom-0 flex h-24 flex-col gap-1 rounded-b-4xl bg-glass-caption px-5 pt-3.5 text-ink-inverse backdrop-blur-glass">
              <span className="text-persona">{name}</span>
              <span className="text-body-sm text-on-cover">{role}</span>
            </span>
          </span>
        ))}
        <span className="sr-only">
          Show next persona: {personas[nextIndex].name}
        </span>
      </button>
    </div>
  );
};
