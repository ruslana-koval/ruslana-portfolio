import Image from "next/image";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { RECOMMENDATIONS, type Recommendation } from "@/content/home";
import { PROFILE } from "@/content/site";

type RecommendationCardProps = {
  recommendation: Recommendation;
};

export const RecommendationCard = ({
  recommendation: { name, role, avatar, text },
}: RecommendationCardProps) => (
  <Reveal as="figure" className="flex h-full min-h-59.5 flex-col gap-6 rounded-panel bg-surface-subtle px-6.25 pt-6 pb-6.25">
    <blockquote className="line-clamp-3 text-quote">
      {text}
    </blockquote>
    <figcaption className="flex flex-1 flex-col items-start justify-between gap-3">
      <div className="flex gap-3">
        <Image
          src={avatar}
          alt={`Portrait of ${name}`}
          width={38}
          height={38}
          className="size-9.5 shrink-0 rounded-avatar"
        />
        <div className="flex min-w-0 flex-col gap-px">
          <p className="text-body font-semibold">{name}</p>
          <p className="text-body-sm text-ink-secondary">{role}</p>
        </div>
      </div>
      <Chip size="sm" href={PROFILE.recommendationsUrl}>
        {RECOMMENDATIONS.readFullLabel}
        <span className="sr-only">, by {name}</span>
      </Chip>
    </figcaption>
  </Reveal>
);
