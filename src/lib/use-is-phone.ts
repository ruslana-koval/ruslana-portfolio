import { useSyncExternalStore } from "react";

/** Below the `md` breakpoint. */
const PHONE_QUERY = "(width < 48rem)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const getIsPhone = () => window.matchMedia(PHONE_QUERY).matches;

/** For behaviour only. Styles use the `max-md:` classes. */
export const useIsPhone = () =>
  useSyncExternalStore(subscribe, getIsPhone, () => false);
