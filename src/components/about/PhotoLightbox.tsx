"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { PHOTO_FOLDER } from "@/components/about/PhotoTile";
import { Button } from "@/components/ui/Button";
import { BEYOND_WORK, type CloudPhoto } from "@/content/about";
import { EASE_CALM, prefersReducedMotion } from "@/lib/motion";

const GROW_MS = 450;

type PhotoLightboxProps = {
  photo: CloudPhoto;
  /** Where the tile was on screen. The photo grows out of it. */
  origin: DOMRect;
  onClose: () => void;
};

/** Large photo over the blurred page. A click anywhere or Escape closes it. */
export const PhotoLightbox = ({
  photo,
  origin,
  onClose,
}: PhotoLightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const image = imageRef.current;
    if (!dialog || !image) return;

    dialog.showModal();

    const grow = () => {
      const end = image.getBoundingClientRect();
      const x = origin.x + origin.width / 2 - (end.x + end.width / 2);
      const y = origin.y + origin.height / 2 - (end.y + end.height / 2);
      const from = `translate(${x}px, ${y}px) scale(${origin.width / end.width})`;
      image.animate(
        [{ transform: from }, { transform: "none" }],
        { duration: GROW_MS, easing: EASE_CALM },
      );
    };

    // The photo has no size until it is loaded.
    if (!prefersReducedMotion()) {
      if (image.complete) grow();
      else image.addEventListener("load", grow, { once: true });
    }

    return () => {
      image.removeEventListener("load", grow);
      dialog.close();
    };
  }, [origin]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={photo.alt}
      onClose={(event) => {
        // In development React opens the dialog twice; skip the first close.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={onClose}
      className="m-auto max-h-none max-w-none cursor-zoom-out flex-col items-center gap-4 overflow-visible bg-transparent backdrop:bg-glass-thick backdrop:backdrop-blur-cover open:flex"
    >
      <Image
        ref={imageRef}
        src={`${PHOTO_FOLDER}/${photo.file}`}
        alt={photo.alt}
        width={960}
        height={1280}
        // The file already has this size; resized copies would show too small.
        unoptimized
        loading="eager"
        className="h-auto max-h-[80dvh] w-auto max-w-[90vw] rounded-card shadow-hover"
      />
      <Button variant="secondary" onClick={onClose}>
        {BEYOND_WORK.closePhotoLabel}
      </Button>
    </dialog>
  );
};
