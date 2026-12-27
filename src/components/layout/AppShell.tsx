"use client";

import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { CvViewerProvider } from "@/components/cv/CvViewerProvider";
import { AppWindow } from "@/components/layout/AppWindow";
import { MAIN_ID } from "@/components/layout/ContentCard";
import { MenuDrawer } from "@/components/layout/MenuDrawer";
import { Sidebar } from "@/components/layout/sidebar/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { SearchProvider } from "@/components/search/SearchProvider";
import { getButtonClasses } from "@/components/ui/Button";
import { MotionToggle } from "@/components/ui/MotionToggle";
import type { SearchGroup } from "@/content/search";
import { classNames } from "@/lib/class-names";
import { useRouteFade } from "@/lib/use-route-fade";

const SHOW_SIDEBAR_ID = "show-sidebar";
const HIDE_SIDEBAR_ID = "hide-sidebar";

type AppShellProps = {
  searchIndex: SearchGroup[];
  children: ReactNode;
};

/** Window, sidebar and top bar around every page. */
export const AppShell = ({ searchIndex, children }: AppShellProps) => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const contentRef = useRouteFade<HTMLDivElement>();

  // The pressed button disappears, so move focus to the one that undoes it.
  const toggleSidebar = (isVisible: boolean) => {
    flushSync(() => setIsSidebarVisible(isVisible));
    document
      .getElementById(isVisible ? HIDE_SIDEBAR_ID : SHOW_SIDEBAR_ID)
      ?.focus();
  };

  return (
    <CvViewerProvider>
      <SearchProvider index={searchIndex}>
        <a
          href={`#${MAIN_ID}`}
          className={getButtonClasses(
            "primary",
            "fixed top-4 left-4 z-50 not-focus:sr-only",
          )}
        >
          Skip to content
        </a>
        <AppWindow>
          <aside
            aria-label="Sidebar"
            className={classNames(
              "sticky top-window-inset hidden h-[calc(100dvh-2*var(--spacing-window-inset))] w-sidebar shrink-0 self-start",
              isSidebarVisible && "lg:flex",
            )}
          >
            <Sidebar
              toggleId={HIDE_SIDEBAR_ID}
              toggleLabel="Hide sidebar"
              onToggle={() => toggleSidebar(false)}
            />
          </aside>

          <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <TopBar
              isSidebarVisible={isSidebarVisible}
              showSidebarId={SHOW_SIDEBAR_ID}
              onShowSidebar={() => toggleSidebar(true)}
              onOpenMenu={() => setIsMenuOpen(true)}
            />
            <MotionToggle
              variant="solid"
              isFloating
              className="fixed right-4 bottom-4 z-30 lg:right-8 lg:bottom-6"
            />
            <div ref={contentRef} className="flex flex-1 flex-col">
              {children}
            </div>
          </div>
        </AppWindow>
      </SearchProvider>
    </CvViewerProvider>
  );
};
