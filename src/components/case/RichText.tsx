import Image from "next/image";
import type { RichTextPart } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type RichTextProps = {
  parts: RichTextPart[];
  /** Size of the pictures, relative to the text. */
  imageClassName?: string;
};

const TONES = { accent: "text-case-accent", faded: "text-ink-faded" };

/** Sentence with coloured words and small pictures between the words. */
export const RichText = ({
  parts,
  imageClassName = "h-[1.12em] w-[2.05em]",
}: RichTextProps) =>
  parts.map((part) =>
    "image" in part ? (
      <Image
        key={part.image.src}
        {...part.image}
        alt={part.image.alt}
        sizes="150px"
        className={classNames(
          "mx-[0.1em] inline-block rounded-pill object-cover align-middle",
          imageClassName,
        )}
      />
    ) : (
      <span key={part.text} className={part.tone && TONES[part.tone]}>
        {part.text}
      </span>
    ),
  );
