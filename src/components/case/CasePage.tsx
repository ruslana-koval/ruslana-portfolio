import type { ReactNode } from "react";
import { CaseHeader } from "@/components/case/CaseHeader";
import { CaseHero } from "@/components/case/CaseHero";
import { HeroIntro } from "@/components/case/HeroIntro";
import { ContentCard, SIDE_PADDING } from "@/components/layout/ContentCard";
import type { CaseStudy } from "@/content/cases/types";
import { getProject } from "@/content/projects";
import { classNames } from "@/lib/class-names";

type CasePageProps = {
  study: CaseStudy;
  children: ReactNode;
  isDark?: boolean;
  /** Font variables of the case. */
  className?: string;
};

/**
 * Template of every case: sticky header, hero and a column of sections.
 * `data-case` turns on the colours of the case (see globals.css).
 *
 * Sections use container queries (`@xl:`, `@3xl:`), because the space they get
 * also depends on whether the sidebar is open.
 */
export const CasePage = ({
  study,
  children,
  isDark = false,
  className,
}: CasePageProps) => (
  <ContentCard isFullBleed isDark={isDark}>
    {/* On phones the nav stands between the hero and the text. */}
    <article
      data-case={study.slug}
      className={classNames("max-md:flex max-md:flex-col", className)}
    >
      <CaseHeader
        project={getProject(study.slug)}
        category={study.category}
        logo={study.logo}
        nav={study.nav}
        isDark={isDark}
      />
      {"title" in study.hero ? (
        <HeroIntro {...study.hero} />
      ) : (
        <CaseHero {...study.hero} />
      )}
      {/* The header stays light: it is glass over the page. */}
      <div
        data-scheme={isDark ? "dark" : undefined}
        className={classNames(SIDE_PADDING, "pt-10 max-md:order-2 max-md:pt-6 sm:pt-16")}
      >
        <div className="@container flex flex-col gap-18 lg:gap-26">
          {children}
        </div>
      </div>
    </article>
  </ContentCard>
);
