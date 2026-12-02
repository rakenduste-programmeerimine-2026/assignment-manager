"use client";

import { useOptimistic, useState, useTransition } from "react";

import { deleteAssignment, toggleAssignmentDone } from "@/app/actions/assignments";
import { GROUPS, groupOf } from "@/lib/date";
import type { Assignment } from "@/lib/types";

import { AssignmentItem } from "./assignment-item";

// Optimistlik muudatus: mida kasutaja just tegi, enne kui server vastas.
type Change = { type: "toggle"; id: string; isDone: boolean } | { type: "delete"; id: string };

function applyChange(assignments: Assignment[], change: Change): Assignment[] {
  if (change.type === "delete") return assignments.filter((a) => a.id !== change.id);
  return assignments.map((a) => (a.id === change.id ? { ...a, is_done: change.isDone } : a));
}

// Tööd tulevad juba sorteeritult (tegemata enne, siis tähtaja järgi),
// siin jagame need ainult gruppidesse.
export function AssignmentList({ assignments }: { assignments: Assignment[] }) {
  // useOptimistic näitab muudatust kohe. Kui server vastab veaga, läheb olek ise tagasi.
  const [optimisticAssignments, addChange] = useOptimistic(assignments, applyChange);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function handleToggle(assignment: Assignment) {
    setError(null);
    startTransition(async () => {
      addChange({ type: "toggle", id: assignment.id, isDone: !assignment.is_done });
      const result = await toggleAssignmentDone(assignment.id, !assignment.is_done);
      if (!result.ok) setError(result.error);
    });
  }

  function handleDelete(assignment: Assignment) {
    if (!window.confirm(`Kas kustutada töö "${assignment.title}"?`)) return;

    setError(null);
    startTransition(async () => {
      addChange({ type: "delete", id: assignment.id });
      const result = await deleteAssignment(assignment.id);
      if (!result.ok) setError(result.error);
    });
  }

  if (optimisticAssignments.length === 0) {
    return <p className="py-8 text-center text-muted">Ühtegi tööd veel ei ole. Lisa esimene ülalt.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p role="alert" className="rounded-md border border-warning px-4 py-2 text-sm font-medium text-warning">
          {error}
        </p>
      )}

      {GROUPS.map((group) => {
        const items = optimisticAssignments.filter((a) => groupOf(a) === group.id);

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
                <AssignmentItem
                  key={assignment.id}
                  assignment={assignment}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
