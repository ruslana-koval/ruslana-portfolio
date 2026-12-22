import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import { HERO } from "@/content/home";
import { RESUME } from "@/content/site";

/** Works as soon as `RESUME.href` is set, together with the sidebar card. */
export const DownloadCvButton = () => {
  const tooltipId = useId();

  if (RESUME.href !== null) {
    return (
      <Button variant="secondary" href={RESUME.href} prefetch={false} download>
        {HERO.resumeLabel}
      </Button>
    );
  }

  return (
    <span className="group/tooltip relative inline-flex cursor-not-allowed">
      <Button
        variant="secondary"
        aria-disabled="true"
        aria-describedby={tooltipId}
      >
        {HERO.resumeLabel}
      </Button>
      <Tooltip id={tooltipId} text="Coming soon" />
    </span>
  );
};
