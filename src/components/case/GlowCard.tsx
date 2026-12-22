import { Glow } from "@/components/case/Glow";
import { Reveal } from "@/components/ui/Reveal";
import type { GlowCardContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type GlowCardProps = GlowCardContent & {
  as?: "div" | "li";
  /** Small card of a row: a glowing dot instead of the tag. */
  isCompact?: boolean;
  className?: string;
};

export const GlowCard = ({
  as,
  tag,
  title,
  text,
  hasGlow = false,
  isCompact = false,
  className,
}: GlowCardProps) => (
  <Reveal
    as={as}
    className={classNames(
      "relative isolate flex flex-col overflow-hidden border border-line-faint bg-surface-subtle",
      isCompact ? "rounded-2xl p-3.5 pb-9" : "rounded-content p-6.75",
      className,
    )}
  >
    {hasGlow && (
      <Glow
        className={classNames(
          "bg-case-ember/55",
          isCompact
            ? "top-[49%] left-[47%] h-40 w-53 blur-glow-sm"
            : "top-[45%] left-[43%] h-75 w-100 blur-glow",
        )}
      />
    )}
    {isCompact && (
      <span
        aria-hidden="true"
        className="size-3.5 rounded-pill bg-ink shadow-status-dot"
      />
    )}
    {tag && (
      <p className="self-start rounded-pill bg-ink/10 px-3 py-1.5 text-caption font-medium text-on-cover">
        {tag}
      </p>
    )}
    <div className={classNames("flex flex-col gap-3", isCompact && "mt-auto")}>
      <h3
        className={
          isCompact
            ? "text-cover-title leading-tight tracking-tight"
            : "text-persona tracking-tight"
        }
      >
        {title}
      </h3>
      <p
        className={classNames(
          "leading-normal text-on-cover-meta",
          isCompact ? "text-body" : "max-w-102.5 text-body-lg",
        )}
      >
        {text}
      </p>
    </div>
  </Reveal>
);
