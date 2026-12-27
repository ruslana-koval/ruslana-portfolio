"use client";

import { useState } from "react";
import { SnowCanvas } from "@/components/snow/SnowCanvas";
import { SnowToggle } from "@/components/snow/SnowToggle";
import { readIsSnowOn, saveIsSnowOn } from "@/lib/snow-preference";

/** Rendered in the browser only, so it can read the saved choice at once. */
export const SnowLayer = () => {
  const [isOn, setIsOn] = useState(readIsSnowOn);

  const toggle = () => {
    setIsOn(!isOn);
    saveIsSnowOn(!isOn);
  };

  return (
    <>
      {isOn && <SnowCanvas />}
      <SnowToggle isOn={isOn} onToggle={toggle} />
    </>
  );
};
