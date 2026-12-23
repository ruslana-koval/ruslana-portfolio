import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { EASE_CALM, prefersReducedMotion } from "@/lib/motion";

const FADE_MS = 200;

/**
 * Fades an element in when another page opens. The first page is left alone,
 * so it never waits for JavaScript.
 */
export const useRouteFade = <Content extends HTMLElement>() => {
  const contentRef = useRef<Content>(null);
  const pathname = usePathname();
  const previousPathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;
    if (prefersReducedMotion()) return;

    contentRef.current?.animate(
      { opacity: [0, 1] },
      { duration: FADE_MS, easing: EASE_CALM },
    );
  }, [pathname]);

  return contentRef;
};
