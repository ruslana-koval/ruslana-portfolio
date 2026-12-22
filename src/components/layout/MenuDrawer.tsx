"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { LocalTime } from "@/components/layout/LocalTime";
import { Sidebar } from "@/components/layout/sidebar/Sidebar";

// Tailwind's `lg` breakpoint, where the sidebar replaces the drawer.
const DESKTOP_QUERY = "(min-width: 64rem)";

type MenuDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

/**
 * Sidebar below 1024px: slides down from the top. A native modal dialog, so
 * the browser handles focus, Escape and the inert page behind it.
 */
export const MenuDrawer = ({ isOpen, onClose }: MenuDrawerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    dialog.showModal();

    // A hidden but open modal would leave the desktop layout unclickable.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) onClose();
    };
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      dialog.close();
    };
  }, [isOpen, onClose]);

  const closeOnBackdropOrLink = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    if (target === event.currentTarget || target.closest("a")) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Menu"
      onClose={onClose}
      onClick={closeOnBackdropOrLink}
      className="mx-auto mt-2 mb-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-search -translate-y-4 overflow-visible rounded-panel bg-window text-ink opacity-0 transition-[translate,opacity,display,overlay] duration-select ease-out transition-discrete backdrop:bg-glass-caption open:flex open:translate-y-0 open:opacity-100 sm:mt-5 starting:open:-translate-y-4 starting:open:opacity-0"
    >
      <Sidebar toggleLabel="Close menu" onToggle={onClose}>
        <LocalTime className="justify-center pt-2 pb-1" />
      </Sidebar>
    </dialog>
  );
};
