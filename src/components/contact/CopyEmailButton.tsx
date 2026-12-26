"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CONTACT_PAGE } from "@/content/contact";
import { classNames } from "@/lib/class-names";

const RESULT_VISIBLE_MS = 2000;

const { email, copyLabel, copiedLabel, copyFailedLabel } = CONTACT_PAGE;
const LABELS = [copyLabel, copiedLabel, copyFailedLabel];

/** An object, so a second click restarts the timer even with the same label. */
type CopyResult = { label: string };

export const CopyEmailButton = () => {
  const [result, setResult] = useState<CopyResult>();
  const visibleLabel = result?.label ?? copyLabel;

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), RESULT_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [result]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setResult({ label: copiedLabel });
    } catch {
      setResult({ label: copyFailedLabel });
    }
  };

  return (
    <>
      <Button variant="secondary" onClick={copyEmail}>
        {/* All labels share one cell, so the button keeps its width. */}
        <span className="grid">
          {LABELS.map((label) => (
            <span
              key={label}
              className={classNames(
                "col-start-1 row-start-1",
                label !== visibleLabel && "invisible",
              )}
            >
              {label}
            </span>
          ))}
        </span>
      </Button>
      <span aria-live="polite" className="sr-only">
        {result?.label}
      </span>
    </>
  );
};
