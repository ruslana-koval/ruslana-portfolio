"use client";

import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { IconButton } from "@/components/ui/IconButton";
import { classNames } from "@/lib/class-names";

/** The parts of the Navigation API used here. TypeScript 5.9 has no types. */
type NavigationHistory = EventTarget & {
  canGoBack: boolean;
  canGoForward: boolean;
};

const getNavigation = () =>
  (window as Window & { navigation?: NavigationHistory }).navigation;

const HISTORY_EVENT = "currententrychange";

const subscribe = (onChange: () => void) => {
  const navigation = getNavigation();
  // Next.js changes the URL while React is committing, when React does not
  // allow state updates. Wait until the commit is done.
  const notify = () => queueMicrotask(onChange);
  navigation?.addEventListener(HISTORY_EVENT, notify);
  return () => navigation?.removeEventListener(HISTORY_EVENT, notify);
};

// Browsers without the API cannot tell, so both buttons stay enabled there.
const getCanGoBack = () => getNavigation()?.canGoBack ?? true;
const getCanGoForward = () => getNavigation()?.canGoForward ?? true;
const getServerValue = () => false;

type HistoryButtonsProps = {
  className?: string;
};

export const HistoryButtons = ({ className }: HistoryButtonsProps) => {
  const router = useRouter();
  const canGoBack = useSyncExternalStore(
    subscribe,
    getCanGoBack,
    getServerValue,
  );
  const canGoForward = useSyncExternalStore(
    subscribe,
    getCanGoForward,
    getServerValue,
  );

  return (
    <div
      role="group"
      aria-label="Page history"
      className={classNames(
        "glass-rim gap-0.5 rounded-pill bg-glass bg-sheen p-0.75 shadow-glass-control backdrop-blur-control",
        className,
      )}
    >
      <IconButton
        icon="chevron-left"
        label="Go back"
        disabled={!canGoBack}
        onClick={() => router.back()}
      />
      <IconButton
        icon="chevron-right"
        label="Go forward"
        disabled={!canGoForward}
        onClick={() => router.forward()}
      />
    </div>
  );
};
