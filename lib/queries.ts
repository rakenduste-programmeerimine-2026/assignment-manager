import "server-only";

import { requireUser } from "@/lib/auth/require-user";

import type { Assignment } from "./types";

/**
 * #6: the signed-in user's assignments. Order: open first, then by due date,
 * then by creation time. No separate user filter is added:
 * RLS only returns own rows anyway, and the (user_id, due_date) index covers the query.
 */
export async function getAssignments(): Promise<Assignment[]> {
  const { supabase } = await requireUser();

  const { data, error } = await supabase
    .from("assignments")
    .select("id, user_id, title, subject, due_date, is_done, created_at")
    .order("is_done", { ascending: true })
    .order("due_date", { ascending: true })
    .order("created_at", { ascending: true });

  // The error reaches the app/error.tsx page.
  if (error) {
    throw new Error("Töid ei õnnestunud laadida.");
  }

  return data;
}
