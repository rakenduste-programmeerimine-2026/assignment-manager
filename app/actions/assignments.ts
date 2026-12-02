"use server";

import { revalidatePath } from "next/cache";

import { currentUser } from "@/lib/auth/current-user";
import { isAssignmentId, validateNewAssignment } from "@/lib/validation";

export type ActionResult = { ok: true } | { ok: false; error: string };

const SIGNED_OUT: ActionResult = { ok: false, error: "Sessioon on aegunud. Logi uuesti sisse." };

/** #5: create an assignment. `user_id` comes from the session, never from the form. */
export async function createAssignment(formData: FormData): Promise<ActionResult> {
  const input = validateNewAssignment(formData);
  if (!input.ok) return input;

  const { supabase, user } = await currentUser();
  if (!user) return SIGNED_OUT;

  const { error } = await supabase.from("assignments").insert({ ...input.value, user_id: user.id });
  if (error) {
    return { ok: false, error: "Tööd ei õnnestunud salvestada. Proovi uuesti." };
  }

  revalidatePath("/");
  return { ok: true };
}

const NOT_FOUND: ActionResult = { ok: false, error: "Tööd ei leitud. Värskenda lehte." };

/**
 * #7: mark an assignment done or not done. RLS only allows changing own rows; if
 * no row changed (someone else's or an already deleted assignment), return an error.
 */
export async function toggleAssignmentDone(id: string, isDone: boolean): Promise<ActionResult> {
  if (!isAssignmentId(id) || typeof isDone !== "boolean") return NOT_FOUND;

  const { supabase, user } = await currentUser();
  if (!user) return SIGNED_OUT;

  const { data, error } = await supabase
    .from("assignments")
    .update({ is_done: isDone })
    .eq("id", id)
    .select("id");

  if (error) return { ok: false, error: "Töö olekut ei õnnestunud muuta. Proovi uuesti." };
  if (data.length === 0) return NOT_FOUND;

  revalidatePath("/");
  return { ok: true };
}

/** #7: delete an assignment. */
export async function deleteAssignment(id: string): Promise<ActionResult> {
  if (!isAssignmentId(id)) return NOT_FOUND;

  const { supabase, user } = await currentUser();
  if (!user) return SIGNED_OUT;

  const { data, error } = await supabase.from("assignments").delete().eq("id", id).select("id");

  if (error) return { ok: false, error: "Tööd ei õnnestunud kustutada. Proovi uuesti." };
  if (data.length === 0) return NOT_FOUND;

  revalidatePath("/");
  return { ok: true };
}
