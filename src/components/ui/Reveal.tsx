"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { watchEnter } from "@/lib/motion";

type RevealProps = ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "li" | "figure";
  /** `rise` fades the element in and up; `fill` slides its child in from the left. */
  effect?: "rise" | "fill";
  /** For an element inside a card that already has its own reveal. */
  isStatic?: boolean;
};

/** Plays once when the element scrolls into view. Styles are in globals.css. */
export const Reveal = ({
  as = "div",
  effect = "rise",
  isStatic = false,
  ...props
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  // All the tags take the same props, so one type is enough.
  const Tag = as as "div";

  useEffect(() => {
    const element = ref.current;
    if (!element || isStatic) return;

    return watchEnter(element, {
      onHide: () => {
        element.dataset.reveal = "hidden";
      },
      onEnter: (delayMs) => {
        element.style.setProperty("--reveal-delay", `${delayMs}ms`);
        element.dataset.reveal = "shown";
      },
    });
  }, [isStatic]);

  return <Tag {...props} ref={ref} data-reveal-effect={effect} />;
};
