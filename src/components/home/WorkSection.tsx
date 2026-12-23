"use client";

import { useState } from "react";
import { WorkCard } from "@/components/home/WorkCard";
import { Reveal } from "@/components/ui/Reveal";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { WORK, type WorkFilter } from "@/content/home";

// The first row can be on screen before scrolling.
const EAGER_COVER_COUNT = 2;

export const WorkSection = () => {
  const [filter, setFilter] = useState<WorkFilter>("all");

  const visibleItems = WORK.items.filter(
    ({ platforms }) => filter === "all" || platforms.includes(filter),
  );

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="flex scroll-mt-6 flex-col gap-6"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 id="work-title" className="text-h2">
            {WORK.title}
          </h2>
          <p className="text-body-lg text-ink-secondary">{WORK.description}</p>
        </div>
        <SegmentedControl
          label="Filter projects"
          options={WORK.filters}
          value={filter}
          onChange={setFilter}
        />
      </Reveal>
      <p role="status" className="sr-only">
        {visibleItems.length} projects shown
      </p>
      <ul className="grid gap-x-6 gap-y-8 md:grid-cols-2">
        {visibleItems.map((item, index) => (
          <Reveal as="li" key={item.slug}>
            <WorkCard item={item} isEager={index < EAGER_COVER_COUNT} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
};
