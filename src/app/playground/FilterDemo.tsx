"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { WORK, type WorkFilter } from "@/content/home";

export const FilterDemo = () => {
  const [filter, setFilter] = useState<WorkFilter>("all");

  return (
    <SegmentedControl
      label="Example filter"
      options={WORK.filters}
      value={filter}
      onChange={setFilter}
    />
  );
};
