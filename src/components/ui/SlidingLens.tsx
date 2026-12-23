import { ACTIVE_LENS } from "@/components/ui/active-lens";
import { classNames } from "@/lib/class-names";

type SlidingLensProps = {
  id: string;
  isActive: boolean;
  /** Look of the highlight. */
  className?: string;
  /** Corners of the highlight, the same as those of the item. */
  cornerClassName?: string;
};

/**
 * Glass highlight behind one item, moved by `useSlidingLens`. The item must be
 * `relative` and the group `isolate`, so the lens stays under all labels.
 */
export const SlidingLens = ({
  id,
  isActive,
  className = ACTIVE_LENS,
  cornerClassName = "rounded-pill",
}: SlidingLensProps) => (
  <span
    aria-hidden="true"
    data-lens={id}
    className={classNames(
      "absolute inset-0 -z-10 origin-top-left",
      !isActive && "opacity-0",
    )}
  >
    <span
      className={classNames(className, "block size-full", cornerClassName)}
    />
  </span>
);
