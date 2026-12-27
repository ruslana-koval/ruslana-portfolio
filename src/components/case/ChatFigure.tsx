import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { ChatAuditContent } from "@/content/cases/types";

type ChatFigureProps = ChatAuditContent["chats"];

/** Screenshots of the chats with their source. */
export const ChatFigure = ({ images, source, date }: ChatFigureProps) => (
  <Reveal
    as="figure"
    className="grid gap-5 @xl:grid-cols-2 @3xl:grid-cols-[minmax(0,363fr)_minmax(0,363fr)_minmax(0,206fr)]"
  >
    {images.map((image) => (
      <Image
        key={image.src}
        {...image}
        alt={image.alt}
        sizes="(min-width: 1280px) 370px, (min-width: 768px) 50vw, 100vw"
        className="w-full rounded-4xl"
      />
    ))}
    <figcaption className="self-end text-body">
      {source}
      <span className="block text-ink-muted">{date}</span>
    </figcaption>
  </Reveal>
);
