const COLORS = [
  { name: "window", className: "bg-window" },
  { name: "surface", className: "bg-surface" },
  { name: "surface-subtle", className: "bg-surface-subtle" },
  { name: "surface-muted", className: "bg-surface-muted" },
  { name: "line", className: "bg-line" },
  { name: "ink", className: "bg-ink" },
  { name: "ink-secondary", className: "bg-ink-secondary" },
  { name: "ink-tertiary", className: "bg-ink-tertiary" },
  { name: "success", className: "bg-success" },
  { name: "success-surface", className: "bg-success-surface" },
  { name: "accent-blue", className: "bg-accent-blue" },
  { name: "accent-orange", className: "bg-accent-orange" },
  { name: "accent-green", className: "bg-accent-green" },
  { name: "accent-indigo", className: "bg-accent-indigo" },
];

const RADII = [
  { name: "glyph", className: "rounded-glyph" },
  { name: "thumbnail", className: "rounded-thumbnail" },
  { name: "tile", className: "rounded-tile" },
  { name: "control", className: "rounded-control" },
  { name: "content", className: "rounded-content" },
  { name: "card", className: "rounded-card" },
  { name: "panel", className: "rounded-panel" },
  { name: "shell", className: "rounded-shell" },
  { name: "cover-panel", className: "rounded-cover-panel" },
  { name: "cover", className: "rounded-cover" },
];

const SHADOWS = [
  { name: "rest", className: "shadow-rest" },
  { name: "hover", className: "shadow-hover" },
  { name: "glass-control", className: "shadow-glass-control" },
  { name: "glass-thumb", className: "shadow-glass-thumb" },
  { name: "glass-panel", className: "shadow-glass-panel" },
];

const TYPE_STYLES = [
  { name: "display", className: "text-display" },
  { name: "display-sm", className: "text-display-sm" },
  { name: "h2", className: "text-h2" },
  { name: "h3", className: "text-h3" },
  { name: "lead", className: "text-lead" },
  { name: "card-title", className: "text-card-title" },
  { name: "title-sm", className: "text-title-sm" },
  { name: "body-lg", className: "text-body-lg" },
  { name: "body", className: "text-body" },
  { name: "body-sm", className: "text-body-sm" },
  { name: "caption", className: "text-caption" },
  { name: "label-caps", className: "text-label-caps uppercase" },
  { name: "badge", className: "text-badge" },
];

const GRID = "grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5";

type SwatchProps = {
  name: string;
  className: string;
};

const Swatch = ({ name, className }: SwatchProps) => (
  <li>
    <div className={`h-20 ${className}`} />
    <p className="mt-2 text-body-sm text-ink-secondary">{name}</p>
  </li>
);

export const TokenGallery = () => (
  <div className="flex flex-col gap-10">
    <ul className={GRID}>
      {COLORS.map(({ name, className }) => (
        <Swatch
          key={name}
          name={name}
          className={`rounded-control border border-line ${className}`}
        />
      ))}
    </ul>
    <ul className={GRID}>
      {RADII.map(({ name, className }) => (
        <Swatch
          key={name}
          name={`radius ${name}`}
          className={`bg-surface-muted ${className}`}
        />
      ))}
    </ul>
    <ul className={GRID}>
      {SHADOWS.map(({ name, className }) => (
        <Swatch
          key={name}
          name={`shadow ${name}`}
          className={`rounded-card bg-surface ${className}`}
        />
      ))}
    </ul>
    <ul className="flex flex-col gap-4">
      {TYPE_STYLES.map(({ name, className }) => (
        <li key={name} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
          <span className="w-24 shrink-0 text-body-sm text-ink-secondary">
            {name}
          </span>
          <span className={className}>Clear, useful, good to look at</span>
        </li>
      ))}
    </ul>
  </div>
);
