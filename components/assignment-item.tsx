import { Button } from "@/components/ui/button";
import { formatDue, groupOf } from "@/lib/date";
import type { Assignment } from "@/lib/types";

type Props = {
  assignment: Assignment;
  onToggle: (assignment: Assignment) => void;
  onDelete: (assignment: Assignment) => void;
};

export function AssignmentItem({ assignment, onToggle, onDelete }: Props) {
  const due = formatDue(assignment.due_date);
  const isOverdue = groupOf(assignment) === "overdue";
  const checkboxId = `done-${assignment.id}`;

  return (
    <li className="flex items-start gap-3 px-4 py-3">
      <input
        id={checkboxId}
        type="checkbox"
        checked={assignment.is_done}
        onChange={() => onToggle(assignment)}
        aria-label={`Tehtud: ${assignment.title}`}
        className="mt-1 size-5 shrink-0 cursor-pointer accent-accent"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <label
            htmlFor={checkboxId}
            className={`block cursor-pointer break-words font-medium ${
              assignment.is_done ? "text-muted line-through" : ""
            }`}
          >
            {assignment.title}
          </label>
          <p className="text-sm text-muted">{assignment.subject}</p>
        </div>

        <p className="shrink-0 text-sm sm:text-right">
          <span className="text-muted">{due.date}</span>
          {/* Möödunud tähtaeg: punane värv JA tekst, mitte ainult värv */}
          <span className={`ml-2 font-medium ${isOverdue ? "text-warning" : "text-muted"}`}>
            {isOverdue ? `möödas, ${due.relative}` : due.relative}
          </span>
        </p>
      </div>

      <Button
        variant="secondary"
        onClick={() => onDelete(assignment)}
        aria-label={`Kustuta: ${assignment.title}`}
        className="shrink-0 px-2 py-1"
      >
        Kustuta
      </Button>
    </li>
  );
}
