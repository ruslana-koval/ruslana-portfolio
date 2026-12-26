import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { RESUME } from "@/content/site";
import { classNames } from "@/lib/class-names";

type CvBarProps = {
  titleId?: string;
  className?: string;
  /** After the download button, for example a close button. */
  children?: ReactNode;
};

/** Name of the document and the download button above the sheet. */
export const CvBar = ({ titleId, className, children }: CvBarProps) => (
  <div className={classNames("flex items-center gap-2", className)}>
    <p id={titleId} className="min-w-0 flex-1 text-title-sm">
      {RESUME.viewerTitle}
    </p>
    <Button href={RESUME.href} prefetch={false} download>
      {RESUME.downloadLabel}
    </Button>
    {children}
  </div>
);
