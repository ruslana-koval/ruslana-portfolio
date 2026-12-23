import { Button } from "@/components/ui/Button";
import { RESUME } from "@/content/site";
import { classNames } from "@/lib/class-names";

type CvActionsProps = { className?: string };

export const CvActions = ({ className }: CvActionsProps) => (
  <div className={classNames("flex flex-wrap gap-2", className)}>
    <Button href={RESUME.href} prefetch={false} download>
      {RESUME.downloadLabel}
    </Button>
    <Button
      variant="secondary"
      href={RESUME.href}
      prefetch={false}
      target="_blank"
      rel="noopener noreferrer"
    >
      {RESUME.newTabLabel}
    </Button>
  </div>
);
