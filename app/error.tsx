"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Kuvatakse, kui avalehe laadimisel tekib viga (nt andmebaas ei vasta).
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Card className="flex flex-col items-start gap-3 border-warning">
      <h1 className="text-lg font-semibold text-warning">Töid ei õnnestunud laadida</h1>
      <p className="text-muted">Midagi läks valesti. Proovi uuesti.</p>
      <Button onClick={reset}>Proovi uuesti</Button>
    </Card>
  );
}
