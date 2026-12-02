import { createClient } from "@/lib/supabase/server";

/**
 * For server actions: the Supabase client and the user, or `user: null` when
 * the session has expired. The action does not redirect; it returns an error the form shows.
 */
export async function currentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}
