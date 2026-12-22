"use client";

import { useId } from "react";
import { Icon } from "@/components/ui/Icon";
import { Tooltip } from "@/components/ui/Tooltip";
import { RESUME } from "@/content/site";
import { classNames } from "@/lib/class-names";

type ResumeCardProps = {
  /** `null` renders the card as disabled with a "Coming soon" tooltip. */
  href: string | null;
};

const CARD =
  "flex w-full items-center gap-2.75 rounded-card py-3.25 pr-2.75 pl-3.25 text-left";

export const ResumeCard = ({ href }: ResumeCardProps) => {
  const tooltipId = useId();
  const isDisabled = href === null;

  const content = (
    <>
      <span
        className={classNames(
          "flex size-9 shrink-0 items-center justify-center rounded-pill",
          isDisabled
            ? "bg-state-disabled"
            : "bg-ink bg-sheen-ink text-ink-inverse shadow-button",
        )}
      >
        <Icon name="file-text" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-px">
        <span className="text-body font-semibold">{RESUME.title}</span>
        <span
          className={classNames(
            "text-body-sm",
            !isDisabled && "text-ink-secondary",
          )}
        >
          {RESUME.meta}
        </span>
      </span>
      <span
        className={classNames(
          "flex size-8.5 shrink-0 items-center justify-center rounded-tile",
          isDisabled
            ? "bg-state-disabled"
            : "glass-rim bg-glass bg-sheen shadow-glass-control transition duration-hover ease-out group-hover/resume:shadow-hover",
        )}
      >
        <Icon name="download" />
      </span>
    </>
  );

  if (isDisabled) {
    return (
      <span className="group/tooltip relative block">
        <button
          type="button"
          aria-disabled="true"
          aria-describedby={tooltipId}
          className={classNames(
            CARD,
            "cursor-not-allowed bg-glass-track text-ink-tertiary",
          )}
        >
          {content}
        </button>
        <Tooltip id={tooltipId} text="Coming soon" />
      </span>
    );
  }

  return (
    <a
      href={href}
      download
      className={classNames(
        CARD,
        "group/resume glass-rim bg-glass-thick bg-sheen-thick shadow-rest transition-transform duration-press ease-out motion-safe:active:scale-98",
      )}
    >
      {content}
    </a>
  );
};
