import { describe, expect, it } from "vitest";

import { isAssignmentId, isRealDate, validateNewAssignment } from "./validation";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

describe("validateNewAssignment", () => {
  it("returns trimmed values", () => {
    expect(
      validateNewAssignment(form({ title: "  Kodutöö 3 ", subject: " Matemaatika", due_date: "2026-12-10" })),
    ).toEqual({ ok: true, value: { title: "Kodutöö 3", subject: "Matemaatika", due_date: "2026-12-10" } });
  });

  it("gives an error for each missing field", () => {
    expect(validateNewAssignment(form({ subject: "a", due_date: "2026-12-10" }))).toEqual({
      ok: false,
      error: "Pealkiri on puudu.",
    });
    expect(validateNewAssignment(form({ title: "a", subject: "  ", due_date: "2026-12-10" }))).toEqual({
      ok: false,
      error: "Aine on puudu.",
    });
    expect(validateNewAssignment(form({ title: "a", subject: "b", due_date: "" })).ok).toBe(false);
  });

  it("follows the table length limits", () => {
    expect(validateNewAssignment(form({ title: "x".repeat(120), subject: "b", due_date: "2026-12-10" })).ok).toBe(true);
    expect(validateNewAssignment(form({ title: "x".repeat(121), subject: "b", due_date: "2026-12-10" })).ok).toBe(false);
    expect(validateNewAssignment(form({ title: "a", subject: "y".repeat(61), due_date: "2026-12-10" })).ok).toBe(false);
  });
});

describe("isRealDate", () => {
  it("allows only real dates", () => {
    expect(isRealDate("2026-12-02")).toBe(true);
    expect(isRealDate("2028-02-29")).toBe(true);
    expect(isRealDate("2026-02-29")).toBe(false);
    expect(isRealDate("2026-13-01")).toBe(false);
    expect(isRealDate("2.12.2026")).toBe(false);
  });
});

describe("isAssignmentId", () => {
  it("recognises a UUID", () => {
    expect(isAssignmentId("3f2b8c1e-9a4d-4c2e-8f1a-2b3c4d5e6f70")).toBe(true);
    expect(isAssignmentId("mock-user")).toBe(false);
    expect(isAssignmentId(42)).toBe(false);
  });
});
