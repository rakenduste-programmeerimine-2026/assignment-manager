import type { Metadata } from "next";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Logi sisse — Tähtajad ühes kohas" };

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-sm px-4 py-12">
      <h1 className="text-2xl font-semibold">Logi sisse</h1>
      <p className="mt-2 text-sm opacity-80">Sinu tööd on nähtavad ainult sulle.</p>
      <LoginForm />
    </main>
  );
}
