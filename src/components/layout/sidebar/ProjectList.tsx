"use client";

import { useId } from "react";
import { usePathname } from "next/navigation";
import { ProjectRow } from "@/components/layout/sidebar/ProjectRow";
import { getProjectHref, PROJECTS } from "@/content/projects";

export const ProjectList = () => {
  const headingId = useId();
  const pathname = usePathname();

  return (
    <nav aria-labelledby={headingId} className="shrink-0">
      {/* text/tertiary in Figma, darkened here to pass WCAG AA contrast. */}
      <div className="flex justify-between px-2.5 pt-2.5 pb-1.5 text-label text-ink-secondary">
        <h2 id={headingId}>Projects</h2>
        <span aria-hidden="true">{PROJECTS.length}</span>
      </div>
      <ul>
        {PROJECTS.map((project) => (
          <li key={project.slug}>
            <ProjectRow
              project={project}
              isActive={getProjectHref(project) === pathname}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};
