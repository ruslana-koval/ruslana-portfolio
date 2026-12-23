import { Reveal } from "@/components/ui/Reveal";
import type { TopicContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type TextBlockProps = TopicContent & {
  /** `serif` is the editorial look; `sans` is Montserrat for a product. */
  variant?: "serif" | "sans";
  /** Space between the heading and the text. */
  gapClassName?: string;
  /** For text inside a card that already has its own reveal. */
  isStatic?: boolean;
  className?: string;
};

const VARIANTS = {
  serif: { font: "font-mulish", title: "text-editorial" },
  sans: { font: "font-montserrat", title: "text-topic" },
} as const;

/** Heading with a column of text under it. */
export const TextBlock = ({
  title,
  paragraphs,
  variant = "serif",
  gapClassName = "gap-4",
  isStatic,
  className,
}: TextBlockProps) => (
  <Reveal
    isStatic={isStatic}
    className={classNames(
      "flex flex-col",
      gapClassName,
      VARIANTS[variant].font,
      className,
    )}
  >
    <h2 className={classNames("text-case-ink", VARIANTS[variant].title)}>
      {title}
    </h2>
    <div className="flex flex-col gap-4 text-note text-ink-secondary">
      {paragraphs.map((paragraph) =>
        typeof paragraph === "string" ? (
          <p key={paragraph}>{paragraph}</p>
        ) : (
          <p key={paragraph.label}>
            <strong className="font-semibold">{paragraph.label}</strong>{" "}
            {paragraph.text}
          </p>
        ),
      )}
    </div>
  </Reveal>
);
