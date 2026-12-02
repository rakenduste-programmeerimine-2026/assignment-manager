import type { Metadata } from "next";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Logi sisse — Tähtajad ühes kohas" };

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Logi sisse</h1>
        <p className="mt-1 text-muted">Sinu tööd on nähtavad ainult sulle.</p>
      </div>
      <LoginForm />
    </div>
  );
}
