"use server";

/*
  AJUTINE MOCK — backend asendab selle faili.

  Siin on mälupõhine andmekiht, et frontendi saaks teha enne, kui backend valmis on.
  Andmed elavad serveri mälus ja kaovad, kui `npm run dev` taaskäivitada.

  Backendi issue'd asendavad need funktsioonid päris Supabase'i päringutega:
    getAssignments    -> lib/queries.ts            (#6)
    createAssignment  -> app/actions/assignments.ts (#5)
    toggleDone        -> app/actions/assignments.ts, toggleAssignmentDone (#7)
    deleteAssignment  -> app/actions/assignments.ts (#7)
  Signatuurid ja tagastatavad väärtused on samad, mis issue'des kirjas.

  Vigade proovimiseks käivita: MOCK_ERRORS=1 npm run dev
  (siis muutmine ja kustutamine ebaõnnestuvad alati).
*/

import { revalidatePath } from "next/cache";
import { connection } from "next/server";

import type { Assignment } from "./types";

export type ActionResult = { ok: true } | { ok: false; error: string };

// Kuupäev `YYYY-MM-DD` kujul, `days` päeva pärast tänast.
function daysFromToday(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function sample(title: string, subject: string, days: number, isDone = false): Assignment {
  return {
    id: crypto.randomUUID(),
    user_id: "mock-user",
    title,
    subject,
    due_date: daysFromToday(days),
    is_done: isDone,
    created_at: new Date().toISOString(),
  };
}

// Hoiame andmed globalThis'is, et need säiliksid ka siis, kui Next.js faili uuesti laeb.
const store = globalThis as unknown as { mockAssignments?: Assignment[] };
store.mockAssignments ??= [
  sample("Essee kliimamuutustest", "Eesti keel", -2),
  sample("Praktikum 4", "Füüsika", 0),
  sample("Kodutöö 5", "Matemaatika", 2),
  sample("Projekti mustand", "Veebirakendused", 5),
  sample("Kursusetöö", "Andmebaasid", 14),
  sample("Ettekande slaidid", "Inglise keel", 30),
  sample("Test 2", "Ajalugu", -5, true),
];

// Väike paus, et laadimisolekud ja "Salvestan..." oleksid ka mockiga näha.
function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shouldFail(): boolean {
  return process.env.MOCK_ERRORS === "1";
}

/** Kõik tööd: tegemata enne, siis tähtaja järgi, siis loomise aja järgi. */
export async function getAssignments(): Promise<Assignment[]> {
  await connection(); // ütleb Next.js-ile, et leht on dünaamiline (päris päring loeb küpsiseid)
  await wait(300);

  return [...store.mockAssignments!].sort((a, b) => {
    if (a.is_done !== b.is_done) return a.is_done ? 1 : -1;
    if (a.due_date !== b.due_date) return a.due_date < b.due_date ? -1 : 1;
    return a.created_at < b.created_at ? -1 : 1;
  });
}

export async function createAssignment(formData: FormData): Promise<ActionResult> {
  await wait(500);

  const title = String(formData.get("title") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const dueDate = String(formData.get("due_date") ?? "");

  if (!title) return { ok: false, error: "Pealkiri on puudu." };
  if (!subject) return { ok: false, error: "Aine on puudu." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return { ok: false, error: "Tähtaeg ei ole korrektne kuupäev." };

  store.mockAssignments!.push({
    id: crypto.randomUUID(),
    user_id: "mock-user",
    title,
    subject,
    due_date: dueDate,
    is_done: false,
    created_at: new Date().toISOString(),
  });

  revalidatePath("/");
  return { ok: true };
}

export async function toggleDone(id: string, isDone: boolean): Promise<ActionResult> {
  await wait(500);
  if (shouldFail()) return { ok: false, error: "Töö olekut ei õnnestunud muuta. Proovi uuesti." };

  const assignment = store.mockAssignments!.find((a) => a.id === id);
  if (!assignment) return { ok: false, error: "Tööd ei leitud." };
  assignment.is_done = isDone;

  revalidatePath("/");
  return { ok: true };
}

export async function deleteAssignment(id: string): Promise<ActionResult> {
  await wait(500);
  if (shouldFail()) return { ok: false, error: "Tööd ei õnnestunud kustutada. Proovi uuesti." };

  store.mockAssignments = store.mockAssignments!.filter((a) => a.id !== id);

  revalidatePath("/");
  return { ok: true };
}
