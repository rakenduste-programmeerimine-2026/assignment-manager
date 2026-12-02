export type Credentials = { email: string; password: string };

export type CredentialsResult =
  | { ok: true; value: Credentials }
  | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Checks the form data before calling Supabase, so an empty or invalid email
 * gets a clear error message right away.
 */
export function readCredentials(formData: FormData): CredentialsResult {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || typeof password !== "string") {
    return { ok: false, error: "Sisesta e-post ja parool." };
  }

  const trimmed = email.trim().toLowerCase();
  if (trimmed === "" || password === "") {
    return { ok: false, error: "Sisesta e-post ja parool." };
  }
  if (!EMAIL.test(trimmed) || trimmed.length > 254) {
    return { ok: false, error: "See ei ole korrektne e-posti aadress." };
  }
  if (password.length > 72) {
    return { ok: false, error: "Parool on liiga pikk." };
  }

  return { ok: true, value: { email: trimmed, password } };
}
