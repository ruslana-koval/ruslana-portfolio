"use client";

import { IconButton, type IconButtonVariant } from "@/components/ui/IconButton";
import { toggleMotion, useMotionPause } from "@/lib/motion-pause";

type MotionToggleProps = {
  variant: IconButtonVariant;
  className?: string;
};

/**
 * Pauses every looped video and animation (WCAG 2.2.2). Only on pages that
 * have one. With reduced motion nothing plays, so there is nothing to pause.
 */
export const MotionToggle = ({ variant, className }: MotionToggleProps) => {
  const { hasLoops, isPaused } = useMotionPause();
  if (!hasLoops) return null;

  const label = isPaused ? "Play animations" : "Pause animations";

  return (
    <div className={className}>
      <IconButton
        icon={isPaused ? "play" : "pause"}
        label={label}
        title={label}
        variant={variant}
        onClick={toggleMotion}
        className="motion-reduce:hidden"
      />
    </div>
  );
};
