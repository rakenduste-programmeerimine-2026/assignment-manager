"use server";

import { redirect } from "next/navigation";

import { readCredentials } from "@/lib/auth/validate";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error: string | null };

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const credentials = readCredentials(formData);
  if (!credentials.ok) {
    return { error: credentials.error };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(credentials.value);

  if (error) {
    // Do not show Supabase's English error text to the user.
    if (error.status === 429) {
      return { error: "Liiga palju katseid. Oota natuke ja proovi uuesti." };
    }
    if (error.status && error.status >= 500) {
      return { error: "Sisselogimine ei õnnestunud. Proovi hiljem uuesti." };
    }
    return { error: "Vale e-post või parool." };
  }

  redirect("/");
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const credentials = readCredentials(formData);
  if (!credentials.ok) {
    return { error: credentials.error };
  }
  if (credentials.value.password.length < 6) {
    return { error: "Parool peab olema vähemalt 6 märki." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(credentials.value);

  if (error) {
    if (error.status === 429) {
      return { error: "Liiga palju katseid. Oota natuke ja proovi uuesti." };
    }
    return { error: "Kontot ei saanud luua. Võib-olla on see e-post juba kasutusel." };
  }

  // With email confirmation enabled in Supabase there is no session yet.
  if (!data.session) {
    return { error: "Kinnita konto e-postis saadetud lingiga ja logi siis sisse." };
  }

  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}
