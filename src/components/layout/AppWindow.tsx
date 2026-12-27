import type { ReactNode } from "react";

type AppWindowProps = {
  children: ReactNode;
};

/**
 * Desktop backdrop and the grey window that holds the whole site. From 1024px
 * the window has no margin above and below: it would scroll away and change the
 * gap around the sticky sidebar.
 */
export const AppWindow = ({ children }: AppWindowProps) => (
  <div className="flex min-h-dvh flex-col bg-canvas bg-backdrop p-2 sm:p-5 lg:py-0">
    <div className="mx-auto flex w-full max-w-window flex-1 gap-2.5 rounded-shell bg-window p-2 shadow-window lg:rounded-none lg:p-window-inset">
      {children}
    </div>
  </div>
);
