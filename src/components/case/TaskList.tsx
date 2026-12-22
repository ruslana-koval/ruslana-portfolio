type TaskListProps = {
  tasks: string[];
};

/** Numbered tasks of a usability test. */
export const TaskList = ({ tasks }: TaskListProps) => (
  <ol className="rounded-content bg-surface-subtle">
    {tasks.map((task, index) => (
      <li key={task} className="flex items-baseline gap-3.5 px-4.5 py-3">
        <span
          aria-hidden="true"
          className="w-5 text-body-lg text-ink-muted tabular-nums"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-body font-medium">{task}</span>
      </li>
    ))}
  </ol>
);
