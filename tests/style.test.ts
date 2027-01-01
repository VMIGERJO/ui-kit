import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { colour, contrast, tokens } from "./colour.ts";

const all = readFileSync("dist/style.css", "utf8");

/** Set on an element by the timeline, not in the stylesheet. */
const setByComponents = new Set(["--years", "--now", "--from", "--to", "--bar"]);

test("every value used in the stylesheet exists", () => {
  const defined = new Set([...all.matchAll(/^\s*(--[\w-]+):/gm)].map((m) => m[1]));
  const used = new Set([...all.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]!));
  expect(used.size).toBeGreaterThan(20);
  expect([...used].filter((u) => !defined.has(u) && !setByComponents.has(u))).toEqual([]);
});

test("colours are only written in tokens.css", () => {
  expect(all.replace(tokens, "")).not.toMatch(/#[\da-f]{3,8}\b|\brgb|hsl|oklch/i);
});

test.each([
  ["text", "ground"],
  ["text", "panel"],
  ["text", "inset"],
  ["muted", "ground"],
  ["muted", "panel"],
  ["muted", "inset"],
  ["data", "ground"],
  ["data", "panel"],
  ["panel", "text"],
  ["panel", "data"],
  ["text", "line"],
  ["danger", "panel"],
  ["danger", "ground"],
  ["on-banner", "banner"],
  ["on-accent", "accent"],
])("%s is readable on %s in light and dark", (front, back) => {
  for (const mode of [0, 1] as const) {
    expect(contrast(colour(front, mode), colour(back, mode))).toBeGreaterThanOrEqual(4.5);
  }
});
