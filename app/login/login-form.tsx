"use client";

import { useActionState, useState } from "react";

import { signIn, signUp, type AuthState } from "./actions";

const initial: AuthState = { error: null };

/**
 * Lihtne vorm, et #4 oleks läbi proovitav. Kujunduse teeb frontend (#8) oma
 * Input ja Button komponentidega; action'id jäävad samaks.
 */
export function LoginForm() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [inState, inAction, inPending] = useActionState(signIn, initial);
  const [upState, upAction, upPending] = useActionState(signUp, initial);

  const action = mode === "in" ? inAction : upAction;
  const pending = mode === "in" ? inPending : upPending;
  const error = mode === "in" ? inState.error : upState.error;

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm font-medium">
        E-post
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-md border px-3 py-2 text-base font-normal"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Parool
        <input
          name="password"
          type="password"
          autoComplete={mode === "in" ? "current-password" : "new-password"}
          required
          className="rounded-md border px-3 py-2 text-base font-normal"
        />
      </label>

      {error ? (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {pending ? "Oota…" : mode === "in" ? "Logi sisse" : "Loo konto"}
      </button>

      <button
        type="button"
        onClick={() => setMode(mode === "in" ? "up" : "in")}
        className="text-sm underline underline-offset-4"
      >
        {mode === "in" ? "Pole veel kontot? Loo konto" : "Konto on olemas? Logi sisse"}
      </button>
    </form>
  );
}
