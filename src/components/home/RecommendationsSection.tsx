import { RecommendationCard } from "@/components/home/RecommendationCard";
import { RECOMMENDATIONS } from "@/content/home";
import { PROFILE } from "@/content/site";

export const RecommendationsSection = () => (
  <section
    aria-labelledby="recommendations-title"
    className="flex flex-col gap-6"
  >
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <h2 id="recommendations-title" className="text-h2">
        {RECOMMENDATIONS.title}
      </h2>
      <a
        href={PROFILE.recommendationsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-glyph text-body-lg text-ink-secondary underline underline-offset-2 transition-colors duration-hover ease-out hover:text-ink max-lg:min-h-11"
      >
        {RECOMMENDATIONS.seeAllLabel}
      </a>
    </div>
    {/* `relative` keeps the cards' sr-only text inside the scrolling row. */}
    <ul className="scrollbar-hidden relative flex snap-x gap-4 overflow-x-auto xl:grid xl:grid-cols-2">
      {RECOMMENDATIONS.items.map((recommendation) => (
        <li
          key={recommendation.name}
          className="w-[85%] max-w-91 shrink-0 snap-start xl:w-auto xl:max-w-none"
        >
          <RecommendationCard recommendation={recommendation} />
        </li>
      ))}
    </ul>
  </section>
);
