import type { Assignment } from "./types";

/*
  Kogu kuupäevaloogika on siin failis.
  Nimed on kirjutatud käsitsi (mitte Intl-iga), et server ja brauser annaksid täpselt sama teksti.
*/

const WEEKDAYS = ["pühapäev", "esmaspäev", "teisipäev", "kolmapäev", "neljapäev", "reede", "laupäev"];
const MONTHS = ["jaan", "veebr", "märts", "apr", "mai", "juuni", "juuli", "aug", "sept", "okt", "nov", "dets"];

const DAY_MS = 24 * 60 * 60 * 1000;

export type Group = "overdue" | "today" | "week" | "later" | "done";

/** Grupid selles järjekorras, nagu need lehel kuvatakse. */
export const GROUPS: { id: Group; title: string }[] = [
  { id: "overdue", title: "Tähtaeg möödas" },
  { id: "today", title: "Täna" },
  { id: "week", title: "See nädal" },
  { id: "later", title: "Hiljem" },
  { id: "done", title: "Tehtud" },
];

/** "2026-11-26" -> Date kohaliku aja keskööl (mitte UTC, et kuupäev ei nihkuks). */
function parseDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Mitu päeva on tänasest tähtajani. Negatiivne = tähtaeg on möödas. */
export function daysUntil(isoDate: string, today = new Date()): number {
  return Math.round((parseDate(isoDate).getTime() - startOfDay(today).getTime()) / DAY_MS);
}

/** Kuhu gruppi töö kuulub. "See nädal" tähendab järgmist 7 päeva. */
export function groupOf(assignment: Assignment, today = new Date()): Group {
  if (assignment.is_done) return "done";

  const days = daysUntil(assignment.due_date, today);
  if (days < 0) return "overdue";
  if (days === 0) return "today";
  if (days <= 7) return "week";
  return "later";
}

/** Tähtaeg inimloetavalt, nt { date: "kolmapäev, 26. nov", relative: "2 päeva pärast" }. */
export function formatDue(isoDate: string, today = new Date()) {
  const date = parseDate(isoDate);
  const days = daysUntil(isoDate, today);

  let relative: string;
  if (days === 0) relative = "täna";
  else if (days === 1) relative = "homme";
  else if (days === -1) relative = "eile";
  else if (days > 1) relative = `${days} päeva pärast`;
  else relative = `${-days} päeva tagasi`;

  return {
    date: `${WEEKDAYS[date.getDay()]}, ${date.getDate()}. ${MONTHS[date.getMonth()]}`,
    relative,
  };
}
