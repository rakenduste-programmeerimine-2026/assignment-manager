"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createAssignment } from "@/app/actions/assignments";

export function AssignmentForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const titleRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return; // topeltsaatmise kaitse

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Kontroll juba brauseris: tühjade väljadega päringut ei saadeta
    const title = String(formData.get("title")).trim();
    const subject = String(formData.get("subject")).trim();
    const dueDate = String(formData.get("due_date"));
    if (!title || !subject || !dueDate) {
      setError("Täida kõik väljad: pealkiri, aine ja tähtaeg.");
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await createAssignment(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      form.reset();
      titleRef.current?.focus();
    });
  }

  return (
    <Card>
      {/* noValidate: kuvame oma veateate, mitte brauseri hüpikut */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Lisa uus töö</h2>

        <Input ref={titleRef} id="title" name="title" label="Pealkiri" placeholder="nt Kodutöö 3" maxLength={120} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input id="subject" name="subject" label="Aine" placeholder="nt Matemaatika" maxLength={60} />
          <Input id="due_date" name="due_date" label="Tähtaeg" type="date" />
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-warning">
            {error}
          </p>
        )}

        <div>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Salvestan..." : "Lisa töö"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
