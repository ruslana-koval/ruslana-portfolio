const STORAGE_KEY = "recent-searches";
const MAX_RECENT = 4;

/** Ids of the items chosen last, newest first. */
export const readRecentIds = (): string[] => {
  // The storage can be blocked or hold something else.
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(stored)
      ? stored.filter((id) => typeof id === "string")
      : [];
  } catch {
    return [];
  }
};

export const saveRecentId = (id: string) => {
  const ids = [id, ...readRecentIds().filter((recent) => recent !== id)];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_RECENT)));
  } catch {
    // Without storage there are just no recent items.
  }
};
