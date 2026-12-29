import { readFileSync } from "node:fs";

export const tokens = readFileSync("src/css/tokens.css", "utf8");

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.040_45 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].toSorted((x, y) => x - y) as [
    number,
    number,
  ];
  return (high + 0.05) / (low + 0.05);
}

/** The value of a colour in tokens.css, in light (0) or dark (1). */
export function colour(name: string, mode: 0 | 1): string {
  const value = new RegExp(`--${name}: (.*);`).exec(tokens)![1]!;
  const found = value.match(/#[\da-f]{6}/g)!;
  return found[mode] ?? found[0];
}
