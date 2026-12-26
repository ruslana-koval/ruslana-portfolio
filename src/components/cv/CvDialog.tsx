"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { CvBar } from "@/components/cv/CvBar";
import { CvSheet } from "@/components/cv/CvSheet";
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
      className="m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-surface text-ink opacity-100 shadow-window transition duration-select ease-calm backdrop:bg-glass-caption backdrop:backdrop-blur-control open:flex open:flex-col sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:max-w-sheet sm:rounded-panel starting:open:opacity-0 motion-safe:starting:open:translate-y-4 motion-safe:starting:open:scale-98"
    >
      <CvBar
        titleId={TITLE_ID}
        className="shrink-0 border-b border-line bg-window p-2.5 pl-5"
      >
        <IconButton
          icon="close"
          label={RESUME.closeLabel}
          variant="glass"
          onClick={close}
        />
      </CvBar>
      {/* Focusable, so the arrow keys scroll it in every browser. */}
      <div
        role="region"
        aria-labelledby={TITLE_ID}
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain -outline-offset-3"
      >
        <CvSheet className="px-5 py-8 sm:p-12" />
      </div>
    </dialog>
  );
};
