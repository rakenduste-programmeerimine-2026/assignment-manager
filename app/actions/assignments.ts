"use server";

import { revalidatePath } from "next/cache";

import { currentUser } from "@/lib/auth/current-user";
import { validateNewAssignment } from "@/lib/validation";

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
