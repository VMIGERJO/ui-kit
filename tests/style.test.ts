import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const tokens = readFileSync("src/css/tokens.css", "utf8");
const all = readFileSync("dist/style.css", "utf8");

/** Set on an element by the timeline, not in the stylesheet. */
const setByComponents = new Set(["--years", "--now", "--from", "--to"]);

test("every value used in the stylesheet exists", () => {
  const defined = new Set([...all.matchAll(/^\s*(--[\w-]+):/gm)].map((m) => m[1]));
  const used = new Set([...all.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]!));
  expect(used.size).toBeGreaterThan(20);
  expect([...used].filter((u) => !defined.has(u) && !setByComponents.has(u))).toEqual([]);
});

test("colours are only written in tokens.css", () => {
  expect(all.replace(tokens, "")).not.toMatch(/#[\da-f]{3,8}\b|rgb|hsl|oklch/i);
});

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.040_45 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].toSorted((x, y) => x - y) as [
    number,
    number,
  ];
  return (high + 0.05) / (low + 0.05);
}

function colour(name: string, mode: 0 | 1): string {
  const value = new RegExp(`--${name}: (.*);`).exec(tokens)![1]!;
  const found = value.match(/#[\da-f]{6}/g)!;
  return found[mode] ?? found[0];
}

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
  ["danger", "panel"],
  ["danger", "ground"],
  ["on-banner", "banner"],
  ["on-accent", "accent"],
])("%s is readable on %s in light and dark", (front, back) => {
  for (const mode of [0, 1] as const) {
    expect(contrast(colour(front, mode), colour(back, mode))).toBeGreaterThanOrEqual(4.5);
  }
});
