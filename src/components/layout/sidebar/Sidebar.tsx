"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ProfileCard } from "@/components/layout/sidebar/ProfileCard";
import { ProjectList } from "@/components/layout/sidebar/ProjectList";
import { ResumeCard } from "@/components/layout/sidebar/ResumeCard";
import { SettingsButton } from "@/components/layout/sidebar/SettingsButton";
import { SiteNav } from "@/components/layout/sidebar/SiteNav";
import { WindowControls } from "@/components/layout/sidebar/WindowControls";
import { RESUME } from "@/content/site";
import { useSlidingLens } from "@/lib/use-sliding-lens";

type SidebarProps = {
  toggleId?: string;
  toggleLabel: string;
  onToggle: () => void;
  /** Extra content under the resume card, used by the mobile menu. */
  children?: ReactNode;
};

/** Glass panel. The same content is the desktop sidebar and the mobile menu. */
export const Sidebar = ({
  toggleId,
  toggleLabel,
  onToggle,
  children,
}: SidebarProps) => {
  const navRef = useSlidingLens<HTMLDivElement>(usePathname());

  return (
    <div className="glass-rim flex w-full flex-col rounded-panel bg-glass bg-sheen shadow-glass-panel backdrop-blur-glass">
      <div className="flex min-h-0 flex-col gap-2 scrollbar-hidden overflow-y-auto overscroll-contain rounded-panel p-2.25">
        <WindowControls
          toggleId={toggleId}
          toggleLabel={toggleLabel}
          onToggle={onToggle}
        />
        <ProfileCard />
        {/* One group, so the highlight also slides from a page to a project. */}
        <div ref={navRef} className="isolate flex shrink-0 flex-col gap-2">
          <SiteNav />
          <ProjectList />
        </div>
        <div className="flex flex-col gap-2.5 pt-3.5">
          <SettingsButton />
          <ResumeCard href={RESUME.href} />
        </div>
        {children}
      </div>
    </div>
  );
};
