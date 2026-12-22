import type { ReactNode } from "react";
import { CaseHeader } from "@/components/case/CaseHeader";
import { CaseHero } from "@/components/case/CaseHero";
import { ContentCard, SIDE_PADDING } from "@/components/layout/ContentCard";
import type { CaseStudy } from "@/content/cases/types";
import { getProject } from "@/content/projects";
import { classNames } from "@/lib/class-names";

type CasePageProps = {
  study: CaseStudy;
  children: ReactNode;
};

/**
 * Template of every case: sticky header, hero and a column of sections.
 * `data-case` turns on the colours of the case, `data-motion` the press motion
 * of its controls (see globals.css).
 *
 * Sections use container queries (`@xl:`, `@3xl:`), because the space they get
 * also depends on whether the sidebar is open.
 */
export const CasePage = ({ study, children }: CasePageProps) => (
  <ContentCard isFullBleed>
    <article data-case={study.slug} data-motion>
      <CaseHeader
        project={getProject(study.slug)}
        category={study.category}
        logo={study.logo}
        nav={study.nav}
      />
      <CaseHero {...study.hero} />
      <div className={classNames(SIDE_PADDING, "pt-10 sm:pt-16")}>
        <div className="@container flex flex-col gap-18 lg:gap-26">
          {children}
        </div>
      </div>
    </article>
  </ContentCard>
);
