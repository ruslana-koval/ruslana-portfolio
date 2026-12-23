import { useSyncExternalStore } from "react";

// Tailwind's `lg` breakpoint. Phones and tablets show only the first page of
// an embedded PDF, or nothing.
const DESKTOP_QUERY = "(min-width: 64rem)";

const subscribe = (onChange: () => void) => {
  const desktop = window.matchMedia(DESKTOP_QUERY);
  desktop.addEventListener("change", onChange);
  return () => desktop.removeEventListener("change", onChange);
};

// Browsers without `pdfViewerEnabled` may still have a viewer, so let them try.
const getCanEmbed = () =>
  window.matchMedia(DESKTOP_QUERY).matches &&
  navigator.pdfViewerEnabled !== false;

const getServerValue = () => false;

/** Whether to embed a PDF instead of showing a picture of it. */
export const useCanEmbedPdf = () =>
  useSyncExternalStore(subscribe, getCanEmbed, getServerValue);
