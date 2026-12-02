"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { signIn, signUp, type AuthState } from "./actions";

const initial: AuthState = { error: null };

export function LoginForm() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [inState, inAction, inPending] = useActionState(signIn, initial);
  const [upState, upAction, upPending] = useActionState(signUp, initial);

  const action = mode === "in" ? inAction : upAction;
  const pending = mode === "in" ? inPending : upPending;
  const error = mode === "in" ? inState.error : upState.error;

  return (
    <Card>
      <form action={action} className="flex flex-col gap-4">
        <Input id="email" name="email" label="E-post" type="email" autoComplete="email" required />
        <Input
          id="password"
          name="password"
          label="Parool"
          type="password"
          autoComplete={mode === "in" ? "current-password" : "new-password"}
          required
        />

        {error && (
          <p role="alert" className="text-sm font-medium text-warning">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={pending}>
            {pending ? "Oota..." : mode === "in" ? "Logi sisse" : "Loo konto"}
          </Button>
          <button
            type="button"
            onClick={() => setMode(mode === "in" ? "up" : "in")}
            className="text-sm text-muted underline underline-offset-4"
          >
            {mode === "in" ? "Pole veel kontot? Loo konto" : "Konto on olemas? Logi sisse"}
          </button>
        </div>
      </form>
    </Card>
  );
}
