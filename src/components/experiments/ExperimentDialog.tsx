"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { ExperimentMeta } from "@/components/experiments/ExperimentMeta";
import { ExperimentPicture } from "@/components/experiments/ExperimentPicture";
import { Button } from "@/components/ui/Button";
import { EXPERIMENTS_PAGE, type Experiment } from "@/content/experiments";
import { classNames } from "@/lib/class-names";

const TITLE_ID = "experiment-title";
const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

type ExperimentDialogProps = {
  experiment: Experiment;
  onClose: () => void;
};

/**
 * Opened experiment. A native modal dialog: the browser keeps the focus inside
 * and handles Escape. Always close it with `close()`, which also returns the
 * focus to the card, and let the `close` event remove it from the page.
 */
export const ExperimentDialog = ({
  experiment,
  onClose,
}: ExperimentDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { title, text, tags, year, media, secondMedia, links } = experiment;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={TITLE_ID}
      onClose={onClose}
      onClick={closeOnBackdrop}
      className={classNames(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-hidden rounded-panel bg-surface text-ink opacity-100 shadow-window transition duration-select ease-calm backdrop:bg-glass-caption backdrop:backdrop-blur-control open:flex starting:open:opacity-0 motion-safe:starting:open:translate-y-4 motion-safe:starting:open:scale-98",
        secondMedia ? "max-w-5xl" : "max-w-3xl",
      )}
    >
      <div
        className={classNames(
          "min-h-0 w-full gap-5 overflow-y-auto p-2.5 pb-6",
          // 128:45 is 16:10 against 9:16, so both pictures get the same height.
          secondMedia
            ? "grid content-start md:grid-cols-[128fr_45fr] md:grid-rows-[auto_1fr] md:gap-x-2.5"
            : "flex flex-col",
        )}
      >
        <ExperimentPicture
          media={media}
          defaultFit="contain"
          sizes="(min-width: 48rem) 748px, 90vw"
          isEager
          className={classNames(
            "w-full shrink-0",
            secondMedia ? "aspect-16/10" : "aspect-4/3 max-h-[60dvh]",
          )}
        />
        <div className="flex flex-col items-start gap-2 px-2.5 sm:px-4">
          <ExperimentMeta tags={tags} year={year} />
          <h2 id={TITLE_ID} className="text-h3">
            {title}
          </h2>
          <p className="max-w-prose text-body-lg text-ink-secondary">{text}</p>
          {(links?.demo || links?.github) && (
            <div className="flex flex-wrap gap-3 pt-3">
              {links.demo && (
                <Button href={links.demo} {...NEW_TAB}>
                  {EXPERIMENTS_PAGE.demoLabel}
                </Button>
              )}
              {links.github && (
                <Button variant="secondary" href={links.github} {...NEW_TAB}>
                  {EXPERIMENTS_PAGE.githubLabel}
                </Button>
              )}
            </div>
          )}
        </div>
        {secondMedia && (
          <figure className="flex flex-col gap-2.5 md:col-start-2 md:row-span-2 md:row-start-1">
            <ExperimentPicture
              media={secondMedia}
              defaultFit="contain"
              sizes="(min-width: 48rem) 260px, 90vw"
              isEager
              className="aspect-9/16 w-full"
            />
            <figcaption className="px-2.5 text-body-sm text-ink-secondary md:px-1.5">
              {secondMedia.caption}
            </figcaption>
          </figure>
        )}
      </div>
      {/* Outside the scrolling part, so it always stays in reach. */}
      <div className="absolute top-5 right-5">
        <Button variant="secondary" autoFocus onClick={close}>
          {EXPERIMENTS_PAGE.closeLabel}
        </Button>
      </div>
    </dialog>
  );
};
