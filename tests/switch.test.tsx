// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { render } from "preact";
import { renderToStaticMarkup } from "preact-render-to-string";
import { act } from "preact/test-utils";
import { beforeEach, expect, test } from "vitest";
import { ThemeSwitch } from "../src/index.ts";
import { startThemeSwitches } from "../src/switch.ts";

const root = document.documentElement;
const button = () => document.querySelector("button")!;

beforeEach(() => {
  localStorage.clear();
  delete root.dataset["theme"];
  render(null, document.body);
  document.body.innerHTML = "";
});

test("on a plain page, the switch changes the colours and remembers it", () => {
  document.body.innerHTML = renderToStaticMarkup(<ThemeSwitch />);
  expect(button().hidden).toBe(true);
  startThemeSwitches();
  expect(button().hidden).toBe(false);
  expect(root.dataset["theme"]).toBeUndefined();
  button().click();
  expect(root.dataset["theme"]).toBe("dark");
  expect(button().getAttribute("aria-checked")).toBe("true");
  expect(localStorage.getItem("theme")).toBe("dark");
  button().click();
  expect(root.dataset["theme"]).toBe("light");
});

test("where Preact runs, the switch starts by itself and stays right after a new render", async () => {
  const show = () => act(() => render(<ThemeSwitch />, document.body));
  await show();
  expect(button().hidden).toBe(false);
  button().click();
  await show();
  expect(button().hidden).toBe(false);
  expect(button().getAttribute("aria-checked")).toBe("true");
});

test("another tab's choice is followed, and clearing it goes back to the system", async () => {
  await act(() => render(<ThemeSwitch />, document.body));
  dispatchEvent(new StorageEvent("storage", { key: "theme", newValue: "dark" }));
  expect(root.dataset["theme"]).toBe("dark");
  dispatchEvent(new StorageEvent("storage", { key: "other", newValue: "light" }));
  expect(root.dataset["theme"]).toBe("dark");
  dispatchEvent(new StorageEvent("storage", { key: null, newValue: null }));
  expect(root.dataset["theme"]).toBeUndefined();
});

test("theme.js applies a saved choice, and ignores anything else", () => {
  const script = readFileSync("src/static/theme.js", "utf8");
  // oxlint-disable-next-line typescript/no-implied-eval, typescript/no-unsafe-call -- It is a classic script, so it can't be imported.
  const run = () => new Function(script)() as undefined;
  localStorage.setItem("theme", "blue");
  run();
  expect(root.dataset["theme"]).toBeUndefined();
  localStorage.setItem("theme", "dark");
  run();
  expect(root.dataset["theme"]).toBe("dark");
});
