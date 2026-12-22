type SteadyLabelProps = {
  children: string;
};

/** Reserves the width of the bold text, so items do not shift when selected. */
export const SteadyLabel = ({ children }: SteadyLabelProps) => (
  <span
    data-label={children}
    className="flex flex-col items-center after:invisible after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-label)]"
  >
    {children}
  </span>
);
