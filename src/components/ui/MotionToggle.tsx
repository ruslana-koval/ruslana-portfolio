"use client";

import { IconButton, type IconButtonVariant } from "@/components/ui/IconButton";
import { classNames } from "@/lib/class-names";
import { toggleMotion, useMotionPause } from "@/lib/motion-pause";

type MotionToggleProps = {
  variant: IconButtonVariant;
  /** Steps aside while a part of the page shows its own button. */
  isFloating?: boolean;
  className?: string;
  buttonClassName?: string;
};

/**
 * Pauses every looped video and animation (WCAG 2.2.2). Only on pages that
 * have one. With reduced motion nothing plays, so there is nothing to pause.
 */
export const MotionToggle = ({
  variant,
  isFloating = false,
  className,
  buttonClassName,
}: MotionToggleProps) => {
  const { hasLoops, hasOwnToggle, isPaused } = useMotionPause();
  if (!hasLoops || (isFloating && hasOwnToggle)) return null;

  const label = isPaused ? "Play animations" : "Pause animations";

  return (
    <div className={className}>
      <IconButton
        icon={isPaused ? "play" : "pause"}
        label={label}
        title={label}
        variant={variant}
        onClick={toggleMotion}
        className={classNames("motion-reduce:hidden", buttonClassName)}
      />
    </div>
  );
};
