"use client";

import { useSyncExternalStore } from "react";
import { PROFILE } from "@/content/site";
import { classNames } from "@/lib/class-names";

const SECOND_IN_MS = 1000;

// Holds the space until the clock starts, so the top bar does not jump.
const TIME_PLACEHOLDER = "0:00:00 PM";

const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: PROFILE.timeZone,
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
});

const subscribeToSeconds = (onTick: () => void) => {
  const interval = setInterval(onTick, SECOND_IN_MS);
  return () => clearInterval(interval);
};

const getTime = () => timeFormat.format(new Date());

// Pages are built ahead of time, so the server has no current time to show.
const getServerTime = () => null;

type LocalTimeProps = {
  className?: string;
};

/** Location and a live clock in Ruslana's time zone. */
export const LocalTime = ({ className }: LocalTimeProps) => {
  const time = useSyncExternalStore(subscribeToSeconds, getTime, getServerTime);

  return (
    <p
      className={classNames(
        "flex items-center gap-2.5 text-label-caps whitespace-nowrap text-ink-secondary uppercase",
        className,
      )}
    >
      <span>{PROFILE.location}</span>
      <span
        aria-hidden="true"
        className="size-0.75 rounded-pill bg-ink-tertiary"
      />
      <time className={classNames("tabular-nums", time === null && "invisible")}>
        {time ?? TIME_PLACEHOLDER}
      </time>
    </p>
  );
};
