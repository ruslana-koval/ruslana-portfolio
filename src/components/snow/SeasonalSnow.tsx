"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { isSnowSeason } from "@/lib/snow-season";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const SnowLayer = dynamic(
  () => import("@/components/snow/SnowLayer").then((module) => module.SnowLayer),
  { ssr: false },
);

/** The page is on screen long before this. */
const LOAD_DELAY_MS = 1200;

/** Loads the snow after the first paint, in season and with motion allowed. */
export const SeasonalSnow = () => {
  const [isReady, setIsReady] = useState(false);
  const isMotionReduced = useReducedMotion();

  useEffect(() => {
    if (!isSnowSeason(new Date())) return;
    const timeoutId = setTimeout(() => setIsReady(true), LOAD_DELAY_MS);
    return () => clearTimeout(timeoutId);
  }, []);

  return isReady && !isMotionReduced ? <SnowLayer /> : null;
};
