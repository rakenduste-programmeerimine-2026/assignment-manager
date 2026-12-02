import { GROUPS, groupOf } from "@/lib/date";
import type { Assignment } from "@/lib/types";

import { AssignmentItem } from "./assignment-item";

// Tööd tulevad juba sorteeritult (tegemata enne, siis tähtaja järgi),
// siin jagame need ainult gruppidesse.
export function AssignmentList({ assignments }: { assignments: Assignment[] }) {
  return (
    <div className="flex flex-col gap-6">
      {GROUPS.map((group) => {
        const items = assignments.filter((a) => groupOf(a) === group.id);

        // Grupi pealkiri ainult siis, kui grupis on töid
        if (items.length === 0) return null;

        const isOverdue = group.id === "overdue";
        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <h2
              id={`group-${group.id}`}
              className={`mb-2 text-sm font-semibold ${isOverdue ? "text-warning" : "text-muted"}`}
            >
              {group.title} ({items.length})
            </h2>
            <ul
              className={`divide-y divide-border rounded-lg border bg-surface ${
                isOverdue ? "border-warning" : "border-border"
              }`}
            >
              {items.map((assignment) => (
                <AssignmentItem key={assignment.id} assignment={assignment} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
