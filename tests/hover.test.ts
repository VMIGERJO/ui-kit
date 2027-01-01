// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { colour, contrast } from "./colour.ts";

const css = ["base", "blocks"].map((f) => readFileSync(`src/css/${f}.css`, "utf8")).join("\n");

/** Contrast of an element's text with its background. A class stands in for the pointer. */
function contrastOf(html: string, mode: 0 | 1, hovered: boolean): number {
  document.head.innerHTML = "<style></style>";
  document.head.firstElementChild!.textContent = css
    .replaceAll(":hover", ".hovered")
    .replace(/(color|background): var\(--([\w-]+)\)/g, (_, property: string, name: string) => {
      return `${property === "color" ? "color" : "background-color"}: ${colour(name, mode)}`;
    });
  document.body.innerHTML = html;
  const element = document.body.querySelector("a, button")!;
  element.classList.toggle("hovered", hovered);
  const { color, backgroundColor } = getComputedStyle(element);
  return contrast(color, backgroundColor);
}

test.each([
  '<a class="button" href="/">Go</a>',
  '<a class="button blue" href="/">Go</a>',
  '<button class="blue">Go</button>',
  '<div class="banner"><a class="button" href="/">Go</a></div>',
  "<button>Go</button>",
  '<button class="quiet">Go</button>',
  '<button aria-pressed="true">Go</button>',
  '<button class="danger">Go</button>',
])("the text of %s is readable, also under the pointer", (html) => {
  for (const mode of [0, 1] as const) {
    expect(contrastOf(html, mode, false)).toBeGreaterThanOrEqual(4.5);
    expect(contrastOf(html, mode, true)).toBeGreaterThanOrEqual(4.5);
  }
});
