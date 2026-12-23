import Image from "next/image";
import type { CSSProperties } from "react";
import type { CharacterContent, CharacterState } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CharacterCardProps = Pick<
  CharacterContent,
  "triggerPrefix" | "whenLabel"
> & {
  state: CharacterState;
  /** Distance from the active card: 0 is active, -1 is the one before it. */
  offset: number;
  /** For example "1 of 5". */
  order: string;
  onSelect: () => void;
};

/** Cards further away are only there to slide in. */
const LAST_VISIBLE_OFFSET = 2;

const getCardOpacity = (offset: number) => {
  const distance = Math.abs(offset);
  if (distance > LAST_VISIBLE_OFFSET) return "opacity-0";
  return classNames(
    distance === LAST_VISIBLE_OFFSET && "opacity-55",
    // On phones only the next card peeks in.
    offset < 0 && "max-md:opacity-0",
  );
};

const MOTION = "transition duration-slide ease-out";

/**
 * One state of the character. The small tile and the large card lie on top of
 * each other and share one picture, so growing needs no layout changes.
 */
export const CharacterCard = ({
  state,
  offset,
  order,
  triggerPrefix,
  whenLabel,
  onSelect,
}: CharacterCardProps) => {
  const { tone, title, subtitle, trigger, when, image } = state;
  const isActive = offset === 0;
  const side = Math.sign(offset);

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${title}, ${order}`}
      aria-hidden={!isActive}
      data-tone={tone}
      // The first step is wider than the others: the active card is larger.
      style={
        {
          "--near": side,
          "--far": offset - side,
        } as CSSProperties
      }
      className={classNames(
        MOTION,
        "pointer-events-none absolute inset-y-0 left-0 w-(--card-width) translate-x-[calc(var(--near)*var(--first-step)+var(--far)*var(--next-step))] md:left-1/2 md:-ml-[calc(var(--card-width)/2)]",
        isActive && "z-10",
        getCardOpacity(offset),
      )}
    >
      <button
        type="button"
        // Screen readers and the keyboard use the arrows and the dots.
        tabIndex={-1}
        aria-label={title}
        onClick={onSelect}
        className={classNames(
          "absolute top-22.5 left-1/2 h-75 w-(--tile-width) -translate-x-1/2 cursor-pointer rounded-content bg-tone-surface",
          Math.abs(offset) <= LAST_VISIBLE_OFFSET &&
            !isActive &&
            "pointer-events-auto",
        )}
      />

      <div
        className={classNames(
          MOTION,
          "absolute inset-x-0 top-0 min-h-120 rounded-content bg-case-board p-2 pb-6 text-ink shadow-case-glow",
          isActive ? "pointer-events-auto" : "scale-75 opacity-0",
        )}
      >
        <div className="h-65.5 rounded-content bg-tone-surface" />
        <div className="flex flex-col gap-3 px-4 pt-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
              <h3 className="text-h3">{title}</h3>
              <p className="rounded-pill bg-tone-surface px-2.5 py-1.25 text-caption font-medium">
                {triggerPrefix} {trigger}
              </p>
            </div>
            <p className="text-body text-ink-secondary">{subtitle}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-body text-ink-body">{whenLabel}</p>
            <p
              data-tone="lilac"
              className="rounded-2xl bg-tone-surface px-4.5 py-3 text-body-sm font-medium text-tone-ink"
            >
              {when}
            </p>
          </div>
        </div>
      </div>

      <Image
        {...image}
        alt={image.alt}
        sizes="140px"
        draggable={false}
        className={classNames(
          MOTION,
          "absolute top-5 left-1/2 h-62.5 w-auto max-w-none -translate-x-1/2",
          !isActive && "translate-y-26 scale-96",
        )}
      />
    </div>
  );
};
