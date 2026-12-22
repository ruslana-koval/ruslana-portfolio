"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { CharacterContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CharacterStageProps = {
  label: string;
  states: CharacterContent["states"];
};

/** Puts the first state in the middle and keeps the circular order. */
const centreFirst = <Item,>(items: Item[]): Item[] => {
  const middle = Math.ceil(items.length / 2);
  return [...items.slice(middle), ...items.slice(0, middle)];
};

/**
 * Character with a picker of its states. All pictures stay in the page on top
 * of each other, so they can cross-fade.
 */
export const CharacterStage = ({ label, states }: CharacterStageProps) => {
  const [activeId, setActiveId] = useState(states[0].id);
  const active = states.find(({ id }) => id === activeId) ?? states[0];

  return (
    <div className="flex flex-col items-center">
      <div
        role="group"
        aria-label={label}
        className="flex h-16 items-center rounded-pill border border-glass-rim bg-picker px-2 shadow-case-glow sm:h-18 sm:gap-2 sm:px-2.5"
      >
        {centreFirst(states).map(({ id, icon, title }) => {
          const isActive = id === active.id;

          return (
            <button
              key={id}
              type="button"
              aria-label={title}
              aria-pressed={isActive}
              onClick={() => setActiveId(id)}
              className={classNames(
                "flex size-11 cursor-pointer items-center justify-center rounded-pill transition duration-select ease-out motion-safe:active:scale-98 sm:size-12",
                isActive
                  ? "scale-108 bg-surface text-case-accent shadow-case-glow"
                  : "text-ink hover:bg-glass active:bg-glass-thick",
              )}
            >
              <Icon
                name={icon}
                className={classNames(
                  "transition-all duration-select ease-out",
                  isActive ? "size-6" : "size-5",
                )}
              />
            </button>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="relative mt-8 h-96 w-full max-w-88 bg-case-glow sm:h-112 sm:mt-11.5"
      >
        {states.map(({ id, image }) => (
          <div
            key={id}
            className={classNames(
              "absolute inset-0 flex justify-center transition duration-select ease-out",
              id !== active.id && "translate-y-3 scale-97 opacity-0",
            )}
          >
            <Image
              {...image}
              alt=""
              sizes="240px"
              className={classNames(
                "h-full w-auto origin-bottom",
                id === active.id && "animate-breathe",
              )}
            />
          </div>
        ))}
      </div>

      <p aria-live="polite" className="flex flex-col items-center text-center">
        <span className="text-heading-sm">{active.title}</span>
        <span className="text-body-sm text-chart-light">{active.text}</span>
      </p>

      <span aria-hidden="true" className="mt-7 flex gap-1.25">
        {states.map(({ id }) => (
          <span
            key={id}
            className={classNames(
              "h-1.5 rounded-pill transition-all duration-select ease-out",
              id === active.id
                ? "w-5 bg-case-accent"
                : "w-1.5 bg-glass-arrow",
            )}
          />
        ))}
      </span>
    </div>
  );
};
