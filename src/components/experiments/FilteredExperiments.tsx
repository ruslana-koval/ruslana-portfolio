"use client";

import { useSearchParams } from "next/navigation";
import { ExperimentsGallery } from "@/components/experiments/ExperimentsGallery";
import {
  parseExperimentFilter,
  type ExperimentFilter,
} from "@/content/experiments";

const TAG_PARAM = "tag";

const setFilterInUrl = (filter: ExperimentFilter) => {
  const url = new URL(window.location.href);
  if (filter === "all") url.searchParams.delete(TAG_PARAM);
  else url.searchParams.set(TAG_PARAM, filter);
  // Next.js follows this call, so `useSearchParams` gets the new value.
  window.history.replaceState(null, "", url);
};

/** Keeps the filter in the URL, so a filtered page can be shared. */
export const FilteredExperiments = () => {
  const filter = parseExperimentFilter(useSearchParams().get(TAG_PARAM));

  return <ExperimentsGallery filter={filter} onFilterChange={setFilterInUrl} />;
};
