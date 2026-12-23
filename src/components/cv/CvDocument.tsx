"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { RESUME } from "@/content/site";
import { classNames } from "@/lib/class-names";
import { useCanEmbedPdf } from "@/lib/use-can-embed-pdf";

// Fits the width and hides the panels of the browser's own PDF viewer.
const PDF_VIEW = "#view=FitH&toolbar=0&navpanes=0";

type CvDocumentProps = {
  /** Limits the height of the embedded PDF, which scrolls by itself. */
  embedClassName?: string;
};

/** The PDF on desktop; a picture of it on smaller screens or as a fallback. */
export const CvDocument = ({ embedClassName }: CvDocumentProps) => {
  const canEmbed = useCanEmbedPdf();
  const [hasFailed, setHasFailed] = useState(false);

  // An `object` does not report a failed file, and Chrome then shows an error
  // instead of the fallback inside it.
  useEffect(() => {
    if (!canEmbed) return;
    const request = new AbortController();
    fetch(RESUME.href, { method: "HEAD", signal: request.signal })
      .then(({ ok }) => setHasFailed(!ok))
      .catch(() => {
        if (!request.signal.aborted) setHasFailed(true);
      });
    return () => request.abort();
  }, [canEmbed]);

  const preview = (
    <Image
      {...RESUME.preview}
      alt={RESUME.preview.alt}
      // The full file, so the text stays sharp when zoomed in.
      unoptimized
      loading="eager"
      className="h-auto w-full rounded-control border border-line"
    />
  );

  if (!canEmbed || hasFailed) return preview;

  return (
    <object
      data={`${RESUME.href}${PDF_VIEW}`}
      type="application/pdf"
      aria-label={RESUME.preview.alt}
      className={classNames(
        "block aspect-[595/842] w-full overflow-y-auto rounded-control",
        embedClassName,
      )}
    >
      {preview}
    </object>
  );
};
