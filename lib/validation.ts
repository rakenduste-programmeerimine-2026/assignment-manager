import type { NewAssignment } from "./types";

export type Validated<T> = { ok: true; value: T } | { ok: false; error: string };

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Whether `YYYY-MM-DD` is a real date (2026-02-30 is not). */
export function isRealDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

/**
 * Server-side check of the new assignment form. The limits match the table's CHECK constraints
 * (supabase/migrations/0001_assignments.sql), so the user gets a clear error
 * before the database rejects the insert.
 */
export function validateNewAssignment(formData: FormData): Validated<NewAssignment> {
  const title = String(formData.get("title") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const dueDate = String(formData.get("due_date") ?? "").trim();

  if (!title) return { ok: false, error: "Pealkiri on puudu." };
  if (title.length > 120) return { ok: false, error: "Pealkiri on liiga pikk (kuni 120 märki)." };
  if (!subject) return { ok: false, error: "Aine on puudu." };
  if (subject.length > 60) return { ok: false, error: "Aine nimi on liiga pikk (kuni 60 märki)." };
  if (!isRealDate(dueDate)) return { ok: false, error: "Tähtaeg ei ole korrektne kuupäev." };

  return { ok: true, value: { title, subject, due_date: dueDate } };
}

/** An assignment id must be a UUID; otherwise there is no point asking the database. */
export function isAssignmentId(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}
