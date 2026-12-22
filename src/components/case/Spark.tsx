import { classNames } from "@/lib/class-names";

type SparkProps = {
  /** Position and size. */
  className: string;
};

/** Decorative star in the colour of the card. */
export const Spark = ({ className }: SparkProps) => (
  <span
    aria-hidden="true"
    className={classNames("absolute leading-tight text-tone-spark", className)}
  >
    ✦
  </span>
);
