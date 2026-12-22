import { classNames } from "@/lib/class-names";

type GlowProps = {
  /** Size, position, blur and, if needed, another colour. */
  className: string;
};

/** Blurred spot of warm light behind the content. The parent cuts it off. */
export const Glow = ({ className }: GlowProps) => (
  <span
    aria-hidden="true"
    className={classNames(
      "pointer-events-none absolute -z-10 rounded-[50%]",
      className,
    )}
  />
);
