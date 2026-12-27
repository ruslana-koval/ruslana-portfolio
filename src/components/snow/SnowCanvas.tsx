"use client";

import { useEffect, useRef } from "react";
import { startSnowfall } from "@/lib/snowfall";

/** Never catches the pointer, and disappears while a dialog is open. */
export const SnowCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) return startSnowfall(canvasRef.current);
  }, []);

  return (
    // `lvh`: the bars of a phone browser do not resize the canvas on scroll.
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-lvh w-full transition-opacity duration-reveal in-[:has(dialog[open])]:hidden print:hidden starting:opacity-0"
    />
  );
};
