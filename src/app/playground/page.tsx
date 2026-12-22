import type { Metadata } from "next";
import Image from "next/image";
import { FilterDemo } from "./FilterDemo";
import { PlaygroundSection } from "./PlaygroundSection";
import { TokenGallery } from "./TokenGallery";
import { RecommendationCard } from "@/components/home/RecommendationCard";
import { WorkCard } from "@/components/home/WorkCard";
import { ContentCard } from "@/components/layout/ContentCard";
import { NavItem } from "@/components/layout/sidebar/NavItem";
import { ProfileCard } from "@/components/layout/sidebar/ProfileCard";
import { ProjectRow } from "@/components/layout/sidebar/ProjectRow";
import { ResumeCard } from "@/components/layout/sidebar/ResumeCard";
import { SettingsButton } from "@/components/layout/sidebar/SettingsButton";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { IconButton } from "@/components/ui/IconButton";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { getProjectCover, PROJECTS } from "@/content/projects";
import { RECOMMENDATIONS, WORK } from "@/content/home";
import { NAV_ENTRIES } from "@/content/site";
import { jetbrainsMono } from "@/fonts/cases";

export const metadata: Metadata = {
  title: "Playground",
  robots: { index: false, follow: false },
};

const LARGE_CARD_COUNT = 2;
const ICON_BUTTON_VARIANTS = ["glass", "plain", "primary"] as const;

// Links to the current page, so trying the states never leaves the playground.
const DEMO_HREF = "/playground";

const [workEntry, aboutEntry] = NAV_ENTRIES;
const [firstProject, secondProject] = PROJECTS;

export default function PlaygroundPage() {
  return (
    <ContentCard>
      <h1 className="text-display">Playground</h1>
      <p className="mt-3 mb-10 max-w-prose text-lead text-ink-secondary">
        Every shared component in one place. The window, sidebar, top bar,
        white card and footer around this text are the real ones.
      </p>

      <PlaygroundSection
        title="Buttons"
        note="Hover, press and tab through them to see the other states."
      >
        <div className="flex flex-wrap gap-3">
          <Button>Get in touch</Button>
          <Button variant="secondary">Download CV</Button>
          <Button href={DEMO_HREF}>Open link</Button>
          <Button disabled>Get in touch</Button>
          <Button variant="secondary" disabled>
            Download CV
          </Button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {ICON_BUTTON_VARIANTS.map((variant) => (
            <IconButton
              key={variant}
              icon="chevron-left"
              label={`Example, ${variant}`}
              variant={variant}
            />
          ))}
          {ICON_BUTTON_VARIANTS.map((variant) => (
            <IconButton
              key={variant}
              icon="chevron-right"
              label={`Example, ${variant}, disabled`}
              variant={variant}
              disabled
            />
          ))}
        </div>
      </PlaygroundSection>

      <PlaygroundSection title="Chips">
        <div className="flex flex-wrap items-center gap-3">
          <Chip>SaaS</Chip>
          <Chip>Mobile app</Chip>
          <Chip size="sm">Product design</Chip>
          <Chip size="sm">2026</Chip>
        </div>
      </PlaygroundSection>

      <PlaygroundSection title="Filter">
        <FilterDemo />
      </PlaygroundSection>

      <PlaygroundSection title="Home cards">
        <div className="grid items-start gap-6 md:grid-cols-2">
          <WorkCard item={WORK.items[0]} />
          <RecommendationCard recommendation={RECOMMENDATIONS.items[0]} />
        </div>
      </PlaygroundSection>

      <PlaygroundSection title="Glass caption">
        <div className="relative h-91 max-w-118 overflow-clip rounded-card border border-line shadow-rest">
          <Image
            src={getProjectCover(secondProject)}
            alt="CourtSpace app on a phone, coach profile screen"
            fill
            sizes="(min-width: 640px) 472px, 100vw"
            className="object-cover"
          />
          <GlassCaption className="absolute bottom-3 left-3">
            Coach profile
          </GlassCaption>
        </div>
      </PlaygroundSection>

      <PlaygroundSection
        title="Project cards"
        note="The “See more” block at the end of each case: two large cards, then three small ones."
      >
        <div
          className={`${jetbrainsMono.variable} grid gap-3 md:grid-cols-2 xl:grid-cols-6`}
        >
          {PROJECTS.map((project, index) => (
            <div
              key={project.slug}
              className={
                index < LARGE_CARD_COUNT ? "xl:col-span-3" : "xl:col-span-2"
              }
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </PlaygroundSection>

      <PlaygroundSection
        title="Sidebar parts"
        note="In the real sidebar the highlight follows the current page."
      >
        <div className="grid gap-6 rounded-card bg-window p-4 sm:grid-cols-2 sm:p-6">
          <div className="flex max-w-sidebar flex-col gap-2">
            <ProfileCard />
            <NavItem entry={workEntry} isActive />
            <NavItem entry={aboutEntry} />
          </div>
          <div className="flex max-w-sidebar flex-col gap-2">
            <ProjectRow project={firstProject} isActive />
            <ProjectRow project={secondProject} />
            <SettingsButton />
            <ResumeCard href={null} />
            <ResumeCard href={DEMO_HREF} />
          </div>
        </div>
      </PlaygroundSection>

      <PlaygroundSection title="Tokens">
        <TokenGallery />
      </PlaygroundSection>
    </ContentCard>
  );
}
