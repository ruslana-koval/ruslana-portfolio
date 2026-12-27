"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { ExperimentMeta } from "@/components/experiments/ExperimentMeta";
import { ExperimentPicture } from "@/components/experiments/ExperimentPicture";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { MotionToggle } from "@/components/ui/MotionToggle";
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
 * On phones it is a full-screen sheet. The bar on top keeps the close button
 * in reach and off the media.
 */
export const ExperimentDialog = ({
  experiment,
  onClose,
}: ExperimentDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const { title, text, tags, year, media, secondMedia, links } = experiment;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // The browser picks the first control, but nothing should look pressed yet.
    sheetRef.current?.focus();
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
        "m-auto h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-surface text-ink opacity-100 shadow-window transition duration-select ease-calm backdrop:bg-glass-caption backdrop:backdrop-blur-control open:flex md:h-fit md:max-h-[calc(100dvh-2rem)] md:w-[calc(100%-2rem)] md:rounded-panel starting:open:opacity-0 motion-safe:starting:open:translate-y-4 motion-safe:starting:open:scale-98",
        secondMedia ? "md:max-w-5xl" : "md:max-w-3xl",
      )}
    >
      <div className="flex shrink-0 items-center gap-2 pt-[calc(0.5rem+env(safe-area-inset-top))] pr-2.5 pb-2 pl-5 md:pl-6.5">
        {/* The heading below names the dialog, so this copy is only visual. */}
        <p aria-hidden="true" className="min-w-0 flex-1 truncate text-title-sm">
          {title}
        </p>
        <MotionToggle variant="glass" />
        <IconButton
          icon="close"
          label={EXPERIMENTS_PAGE.closeLabel}
          variant="glass"
          onClick={close}
        />
      </div>
      <div
        ref={sheetRef}
        tabIndex={-1}
        className={classNames(
          "flex min-h-0 w-full flex-col gap-5 overflow-y-auto max-md:flex-1 overscroll-contain px-2.5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] outline-none",
          // 128:45 is 16:10 against 9:16, so both pictures get the same height.
          secondMedia &&
            "md:grid md:content-start md:grid-cols-[minmax(0,128fr)_minmax(0,45fr)] md:grid-rows-[auto_1fr] md:gap-x-2.5",
        )}
      >
        <ExperimentPicture
          media={media}
          defaultFit="contain"
          sizes="(min-width: 48rem) 748px, 100vw"
          isEager
          className={classNames(
            "w-full shrink-0",
            secondMedia ? "aspect-16/10" : "aspect-4/3 max-h-[60dvh]",
          )}
        />
        <div className="flex shrink-0 flex-col items-start gap-2 px-2.5 sm:px-4">
          <h2 id={TITLE_ID} className="text-h3">
            {title}
          </h2>
          <ExperimentMeta tags={tags} year={year} />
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
          <figure className="flex shrink-0 flex-col gap-2.5 max-md:items-center md:col-start-2 md:row-span-2 md:row-start-1">
            <ExperimentPicture
              media={secondMedia}
              defaultFit="contain"
              sizes="(min-width: 48rem) 260px, 90vw"
              isEager
              className="aspect-9/16 max-md:h-[60dvh] max-md:max-w-full md:w-full"
            />
            <figcaption className="px-2.5 text-body-sm text-ink-secondary md:px-1.5">
              {secondMedia.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </dialog>
  );
};
