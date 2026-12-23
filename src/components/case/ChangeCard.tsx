import Image from "next/image";
import type { ChangeCardContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type ChangeCardProps = ChangeCardContent & {
  topic: string;
  /** "Before" or "After". */
  label: string;
  isAfter?: boolean;
};

const CHIP = "rounded-pill px-2.5 py-1 text-caption font-medium";

/** One screen before or after the usability test. */
export const ChangeCard = ({
  topic,
  label,
  isAfter = false,
  image,
  title,
  text,
}: ChangeCardProps) => (
  <article
    data-tone={isAfter ? "lilac" : undefined}
    className={classNames(
      "flex h-full flex-col gap-3.5 rounded-content p-3.5 pb-4.5",
      isAfter ? "bg-tone-surface" : "bg-surface-subtle",
    )}
  >
    <div className="flex items-center justify-between gap-2">
      <p
        className={classNames(
          CHIP,
          "bg-surface",
          isAfter ? "text-tone-ink" : "text-ink-muted",
        )}
      >
        {topic}
      </p>
      <p
        className={classNames(
          CHIP,
          isAfter
            ? "bg-tone-ink text-ink-inverse"
            : "bg-surface-muted text-ink-muted",
        )}
      >
        {label}
      </p>
    </div>
    <Image
      {...image}
      alt={image.alt}
      sizes="(min-width: 1280px) 210px, (min-width: 640px) 45vw, 90vw"
      className="w-full rounded-2xl"
    />
    <div className="flex flex-col gap-1.5">
      <h3
        className={classNames(
          "text-body-lg leading-tight font-semibold",
          isAfter && "text-tone-ink",
        )}
      >
        {title}
      </h3>
      <p
        className={classNames(
          "text-body-sm leading-normal",
          isAfter ? "text-ink-body" : "text-ink-muted",
        )}
      >
        {text}
      </p>
    </div>
  </article>
);
