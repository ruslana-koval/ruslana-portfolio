"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import { IconButton } from "@/components/ui/IconButton";
import { BEYOND_WORK, CLOUD_PHOTOS } from "@/content/about";
import { prefersReducedMotion } from "@/lib/motion";
import { useSwipe } from "@/lib/use-swipe";

const FADE_MS = 200;
const FADE = [{ opacity: 0 }, { opacity: 1 }];
const GROW = [{ scale: 0.96 }, { scale: 1 }];

/** Size of the files. The browser corrects it when a photo is loaded. */
const PHOTO_SIZE = { width: 960, height: 1280 };

const ARROW =
  "lg:size-11 md:absolute md:top-1/2 md:-translate-y-1/2 motion-safe:md:active:scale-98";

const COUNT = CLOUD_PHOTOS.length;

/** The photos go round: after the last one comes the first. */
const wrap = (index: number) => (index + COUNT) % COUNT;

type PhotoLightboxProps = {
  startIndex: number;
  /** Tile that opened the photo. It gets the focus back. */
  opener: HTMLElement;
  onClose: () => void;
};

/**
 * One photo over the dimmed page, with its caption above. A native modal
 * dialog: the browser keeps the focus inside and makes the page inert.
 */
export const PhotoLightbox = ({
  startIndex,
  opener,
  onClose,
}: PhotoLightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);
  const [index, setIndex] = useState(startIndex);
  const { src, alt, caption } = CLOUD_PHOTOS[index];

  const animate = (direction: PlaybackDirection) => {
    if (prefersReducedMotion()) return;
    const options: KeyframeAnimationOptions = {
      duration: FADE_MS,
      easing: "ease-out",
      direction,
      fill: "forwards",
    };
    stageRef.current?.animate(GROW, options);
    return dialogRef.current?.animate(FADE, options);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    // Not the first button: nothing should look selected yet.
    dialog.focus();
    animate("normal");

    return () => {
      dialog.close();
      // Safari does not focus a button on click, so the browser forgets it.
      opener.focus({ preventScroll: true });
    };
  }, [opener]);

  // The neighbours are ready before the reader asks for them.
  useEffect(() => {
    [index - 1, index + 1].forEach((neighbour) => {
      new window.Image().src = CLOUD_PHOTOS[wrap(neighbour)].src;
    });
  }, [index]);

  const move = (step: number) => setIndex((current) => wrap(current + step));
  const showPrevious = () => move(-1);
  const showNext = () => move(1);

  const close = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const fade = animate("reverse");
    if (fade) fade.onfinish = onClose;
    else onClose();
  };

  const { targetRef, wasSwipe, handlers } = useSwipe<HTMLElement>({
    onLeft: showNext,
    onRight: showPrevious,
    onDown: close,
  });

  const closeOnBackdrop = (event: MouseEvent) => {
    const isControl = (event.target as Element).closest("button, img, p");
    if (!isControl && !wasSwipe()) close();
  };

  const moveWithKeys = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") showPrevious();
    else if (event.key === "ArrowRight") showNext();
    else return;
    event.preventDefault();
  };

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-label={BEYOND_WORK.viewerLabel}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClose={(event) => {
        // In development React opens the dialog twice; skip the first close.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={closeOnBackdrop}
      onKeyDown={moveWithKeys}
      {...handlers}
      className="m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom overflow-hidden bg-scrim text-ink-inverse outline-none backdrop-blur-cover backdrop:bg-transparent"
    >
      <div
        ref={stageRef}
        className="relative flex size-full flex-col gap-3 px-3 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:gap-4 md:p-5"
      >
        <div className="flex min-h-11 shrink-0 items-center justify-center px-13">
          <p
            aria-live="polite"
            className="rounded-3xl border border-glass-dark-rim bg-glass-caption px-4 py-2 text-center text-body font-medium text-balance backdrop-blur-caption"
          >
            {caption}
          </p>
        </div>
        <figure ref={targetRef} className="relative min-h-0 flex-1 md:mx-16">
          <Image
            key={src}
            src={src}
            alt={alt}
            {...PHOTO_SIZE}
            // The file already has this size; resized copies would show too small.
            unoptimized
            loading="eager"
            draggable={false}
            className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full rounded-card object-contain"
          />
        </figure>
        <div className="flex shrink-0 flex-col items-center gap-1">
          <div className="flex items-center gap-5">
            <IconButton
              icon="chevron-left"
              label={BEYOND_WORK.previousPhotoLabel}
              variant="solid"
              onClick={showPrevious}
              className={`${ARROW} md:left-5`}
            />
            <p className="min-w-14 text-center text-body font-medium tabular-nums">
              {index + 1} / {COUNT}
            </p>
            <IconButton
              icon="chevron-right"
              label={BEYOND_WORK.nextPhotoLabel}
              variant="solid"
              onClick={showNext}
              className={`${ARROW} md:right-5`}
            />
          </div>
          <p className="text-caption text-on-cover">{BEYOND_WORK.credit}</p>
        </div>
        <IconButton
          icon="close"
          label={BEYOND_WORK.closePhotoLabel}
          variant="solid"
          onClick={close}
          className="absolute top-[calc(0.75rem+env(safe-area-inset-top))] right-3 md:top-5 md:right-5 lg:size-11"
        />
      </div>
    </dialog>
  );
};
