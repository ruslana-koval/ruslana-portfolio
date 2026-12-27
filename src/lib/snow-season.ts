const DECEMBER = 11;
const JANUARY = 0;
const LAST_DAY_IN_JANUARY = 15;

/** From 1 December to 15 January, both included, in the visitor's time zone. */
export const isSnowSeason = (date: Date) =>
  date.getMonth() === DECEMBER ||
  (date.getMonth() === JANUARY && date.getDate() <= LAST_DAY_IN_JANUARY);
