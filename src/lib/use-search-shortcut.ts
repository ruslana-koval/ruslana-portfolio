import { useEffect, useEffectEvent } from "react";

const LATIN_LETTER = /^[a-z]$/;

/** ⌘K or Ctrl+K, also with a keyboard set to Ukrainian. */
const isCommandK = ({ metaKey, ctrlKey, altKey, shiftKey, key, code }: KeyboardEvent) => {
  if (metaKey === ctrlKey || altKey || shiftKey) return false;
  const letter = key.toLowerCase();
  return letter === "k" || (code === "KeyK" && !LATIN_LETTER.test(letter));
};

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.matches("input, textarea, select"));

/** Calls `onOpen` for ⌘K, Ctrl+K and "/", unless a dialog is already open. */
export const useSearchShortcut = (onOpen: () => void) => {
  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const isSlash =
      event.key === "/" &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !isTyping(event.target);
    if (!isSlash && !isCommandK(event)) return;

    // Otherwise the browser opens its own search.
    event.preventDefault();
    if (!document.querySelector("dialog[open]")) onOpen();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
};
