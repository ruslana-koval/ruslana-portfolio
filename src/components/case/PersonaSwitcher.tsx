"use client";

import { useState } from "react";
import { PersonaAvatars } from "@/components/case/PersonaAvatars";
import { PersonaDetails } from "@/components/case/PersonaDetails";
import { PersonaPhoto } from "@/components/case/PersonaPhoto";
import { Reveal } from "@/components/ui/Reveal";
import type { PersonasContent } from "@/content/cases/types";

type PersonaSwitcherProps = PersonasContent;

/**
 * The photo opens the next persona, an avatar opens that persona. All personas
 * stay in the page on top of each other, so they can cross-fade.
 */
export const PersonaSwitcher = ({
  label,
  hint,
  personas,
}: PersonaSwitcherProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = personas[activeIndex];

  return (
    <div className="grid gap-8 @3xl:grid-cols-[minmax(0,24.5rem)_minmax(0,1fr)]">
      <h3 className="sr-only">{label}</h3>
      <p aria-live="polite" className="sr-only">
        {`${active.name}. ${active.role}`}
      </p>

      <Reveal className="flex w-full max-w-98 flex-col gap-4 @max-3xl:mx-auto">
        <PersonaPhoto
          personas={personas}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />
        <PersonaAvatars
          personas={personas}
          activeIndex={activeIndex}
          hint={hint}
          onSelect={setActiveIndex}
        />
      </Reveal>

      <Reveal className="grid">
        {personas.map((persona) => (
          <PersonaDetails
            key={persona.id}
            persona={persona}
            isActive={persona === active}
          />
        ))}
      </Reveal>
    </div>
  );
};
