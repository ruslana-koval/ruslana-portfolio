import type { ReactNode } from "react";

type AppWindowProps = {
  children: ReactNode;
};

/** Desktop backdrop and the rounded grey window that holds the whole site. */
export const AppWindow = ({ children }: AppWindowProps) => (
  <div className="flex min-h-dvh flex-col bg-canvas bg-backdrop p-2 sm:p-5">
    <div className="mx-auto flex w-full max-w-window flex-1 gap-2.5 rounded-shell bg-window p-2 shadow-window lg:p-2.5">
      {children}
    </div>
  </div>
);
