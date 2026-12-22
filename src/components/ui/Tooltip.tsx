type TooltipProps = {
  /** The trigger points here with `aria-describedby`. */
  id: string;
  text: string;
};

/** Shows on hover and keyboard focus of the nearest `group/tooltip` parent. */
export const Tooltip = ({ id, text }: TooltipProps) => (
  <span
    id={id}
    role="tooltip"
    className="pointer-events-none invisible absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 rounded-tile bg-ink px-2 py-1 text-caption whitespace-nowrap text-ink-inverse opacity-0 transition duration-hover ease-out group-focus-within/tooltip:visible group-focus-within/tooltip:opacity-100 group-hover/tooltip:visible group-hover/tooltip:opacity-100"
  >
    {text}
  </span>
);
