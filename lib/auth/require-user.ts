import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

/**
 * Start of server actions and server components (#5, #6, #7): returns the Supabase
 * client with the user, or redirects to sign-in. `user.id` always comes from
 * here, never from the form, and RLS checks the same thing in the database.
 */
export async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return { supabase, user };
}
