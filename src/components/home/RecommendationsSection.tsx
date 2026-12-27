import { RecommendationCard } from "@/components/home/RecommendationCard";
import { Carousel } from "@/components/ui/Carousel";
import { RECOMMENDATIONS } from "@/content/home";
import { PROFILE } from "@/content/site";

export const RecommendationsSection = () => (
  <section aria-labelledby="recommendations-title">
    <Carousel
      label={RECOMMENDATIONS.title}
      previousLabel={RECOMMENDATIONS.previousLabel}
      nextLabel={RECOMMENDATIONS.nextLabel}
      heading={
        <h2 id="recommendations-title" className="text-h2">
          {RECOMMENDATIONS.title}
        </h2>
      }
      action={
        <a
          href={PROFILE.recommendationsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-glyph text-body-lg text-ink-secondary underline underline-offset-2 transition-colors duration-hover ease-out hover:text-ink max-lg:min-h-11 lg:min-h-6"
        >
          {RECOMMENDATIONS.seeAllLabel}
        </a>
      }
      items={RECOMMENDATIONS.items.map((recommendation) => ({
        key: recommendation.name,
        content: <RecommendationCard recommendation={recommendation} />,
        className: "w-11/12 max-w-91",
      }))}
      // On phones the row runs to the edge of the page.
      viewportClassName="rounded-panel max-sm:-mx-5 max-sm:scroll-px-5 max-sm:rounded-none max-sm:px-5"
      // `after` plus the gap is the page margin behind the last card.
      trackClassName="gap-4 max-sm:after:w-1 max-sm:after:shrink-0"
    />
  </section>
);
