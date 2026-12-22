"use client";

import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { AppWindow } from "@/components/layout/AppWindow";
import { MenuDrawer } from "@/components/layout/MenuDrawer";
import { Sidebar } from "@/components/layout/sidebar/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { classNames } from "@/lib/class-names";

const SHOW_SIDEBAR_ID = "show-sidebar";
const HIDE_SIDEBAR_ID = "hide-sidebar";

type AppShellProps = {
  children: ReactNode;
};

/** Window, sidebar and top bar around every page. */
export const AppShell = ({ children }: AppShellProps) => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // The pressed button disappears, so move focus to the one that undoes it.
  const toggleSidebar = (isVisible: boolean) => {
    flushSync(() => setIsSidebarVisible(isVisible));
    document
      .getElementById(isVisible ? HIDE_SIDEBAR_ID : SHOW_SIDEBAR_ID)
      ?.focus();
  };

  return (
    <AppWindow>
      <aside
        aria-label="Sidebar"
        className={classNames(
          "sticky top-7.5 hidden max-h-[calc(100dvh-3.125rem)] w-sidebar shrink-0 self-start",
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
        {children}
      </div>
    </AppWindow>
  );
};
