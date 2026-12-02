import { formatDue, groupOf } from "@/lib/date";
import type { Assignment } from "@/lib/types";

export function AssignmentItem({ assignment }: { assignment: Assignment }) {
  const due = formatDue(assignment.due_date);
  const isOverdue = groupOf(assignment) === "overdue";

  return (
    <li className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className={`break-words font-medium ${assignment.is_done ? "text-muted" : ""}`}>{assignment.title}</p>
        <p className="text-sm text-muted">{assignment.subject}</p>
      </div>

      <p className="shrink-0 text-sm sm:text-right">
        <span className="text-muted">{due.date}</span>
        {/* Möödunud tähtaeg: punane värv JA tekst ("... päeva tagasi"), mitte ainult värv */}
        <span className={`ml-2 font-medium ${isOverdue ? "text-warning" : "text-muted"}`}>
          {isOverdue ? `möödas, ${due.relative}` : due.relative}
        </span>
      </p>
    </li>
  );
}
