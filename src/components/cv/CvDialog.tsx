"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { CvActions } from "@/components/cv/CvActions";
import { CvDocument } from "@/components/cv/CvDocument";
import { IconButton } from "@/components/ui/IconButton";
import { RESUME } from "@/content/site";

const TITLE_ID = "cv-dialog-title";

type CvDialogProps = {
  onClose: () => void;
};

/**
 * CV over the page. A native modal dialog, like `ExperimentDialog`: the
 * browser keeps the focus inside, handles Escape and returns the focus.
 */
export const CvDialog = ({ onClose }: CvDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
      className="m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-3xl overflow-hidden rounded-panel bg-transparent text-ink opacity-100 shadow-window transition duration-select ease-calm backdrop:bg-glass-caption backdrop:backdrop-blur-control open:flex sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] starting:open:opacity-0 motion-safe:starting:open:translate-y-4 motion-safe:starting:open:scale-98"
    >
      <div className="glass-rim flex min-h-0 w-full flex-col rounded-panel bg-glass-thick bg-sheen-thick backdrop-blur-glass not-supports-backdrop-filter:bg-window">
        <header className="flex flex-wrap items-center gap-2 p-2.5 pl-4">
          <h2 id={TITLE_ID} className="flex-1 text-card-title">
            {RESUME.title}
          </h2>
          <CvActions className="max-sm:order-last max-sm:w-full" />
          <IconButton
            icon="close"
            label={RESUME.closeLabel}
            variant="glass"
            onClick={close}
          />
        </header>
        <div className="min-h-0 overflow-y-auto overscroll-contain rounded-b-panel px-2.5 pb-2.5">
          <CvDocument embedClassName="max-h-[calc(100dvh-6.5rem)]" />
        </div>
      </div>
    </dialog>
  );
};
