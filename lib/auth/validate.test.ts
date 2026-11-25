import { describe, expect, it } from "vitest";

import { readCredentials } from "./validate";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

describe("readCredentials", () => {
  it("returns the trimmed email and the password", () => {
    expect(readCredentials(form({ email: "  Tudeng@Tlu.ee ", password: "salasõna1" }))).toEqual({
      ok: true,
      value: { email: "tudeng@tlu.ee", password: "salasõna1" },
    });
  });

  it("rejects a missing or empty field", () => {
    expect(readCredentials(form({ email: "a@b.ee" })).ok).toBe(false);
    expect(readCredentials(form({ email: "   ", password: "x" })).ok).toBe(false);
    expect(readCredentials(form({ email: "a@b.ee", password: "" })).ok).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = readCredentials(form({ email: "pole-meil", password: "x" }));
    expect(result).toEqual({ ok: false, error: "See ei ole korrektne e-posti aadress." });
  });

  it("keeps the password as is (spaces are part of it)", () => {
    const result = readCredentials(form({ email: "a@b.ee", password: " x " }));
    expect(result.ok && result.value.password).toBe(" x ");
  });

  it("rejects a too long password", () => {
    expect(readCredentials(form({ email: "a@b.ee", password: "x".repeat(73) })).ok).toBe(false);
  });
});
