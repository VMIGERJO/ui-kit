// @vitest-environment happy-dom
import { render } from "preact";
import { renderToStaticMarkup } from "preact-render-to-string";
import { expect, test, vi } from "vitest";
import { ConfirmButton, IconButton } from "../src/app.tsx";
import { PartList, PartPath, StatusLine, type ThingToTry, TryPanel } from "../src/demo.tsx";

const thing = (id: string, more: Partial<ThingToTry> = {}): ThingToTry => ({
  id,
  label: id,
  text: "Watch",
  run: () => {},
  ...more,
});

const panel = (things: ThingToTry[]) => (
  <TryPanel
    things={things}
    status="All is well"
    running
    setRunning={() => {}}
    startOver={() => {}}
  />
);

test("the bar on a phone knows how many buttons share it, and the place of each", () => {
  const html = renderToStaticMarkup(panel([thing("A", { on: true }), thing("B")]));
  expect(html).toMatch(/<ul style="--count:\s*2/);
  expect(html).toMatch(/--place:\s*1;?"><button type="button" class="quiet">B/);
  expect(html).toContain('class="is-on">A');
});

test("a press on a thing to try runs it, unless it is disabled", () => {
  const run = vi.fn<() => void>();
  render(panel([thing("A", { run }), thing("B", { run, disabled: true })]), document.body);
  for (const button of document.querySelectorAll<HTMLElement>("li button")) button.click();
  expect(run).toHaveBeenCalledOnce();
  render(null, document.body);
});

test("the last part has no next one", () => {
  const html = renderToStaticMarkup(<PartPath overview={() => {}} />);
  expect(html.match(/<button/g)).toHaveLength(1);
});

test("the status line is read aloud, and a part says what it is", () => {
  expect(renderToStaticMarkup(<StatusLine title="Off" text="x" attention />)).toBe(
    '<section class="status attention" aria-label="Status"><p aria-live="polite"><strong>Off</strong> <span>x</span></p></section>',
  );
  const html = renderToStaticMarkup(
    <PartList parts={[{ name: "Pump", text: "Moves water", kind: "stand-in" }]} />,
  );
  expect(html).toContain('<li class="part-block stand-in"><strong>Pump</strong>');
  expect(html).toContain('<span class="kind">Simulated</span>');
});

test("an icon button names what it acts on", () => {
  const html = renderToStaticMarkup(<IconButton icon="edit" label="Edit" subject="Basil" />);
  expect(html).toContain('class="icon quiet" aria-label="Edit Basil"');
});

test("removing takes a second press", async () => {
  const onConfirm = vi.fn<() => void>();
  render(<ConfirmButton label="Remove" subject="Basil" onConfirm={onConfirm} />, document.body);
  const button = document.querySelector("button")!;
  button.click();
  await vi.waitFor(() => expect(button.textContent).toBe("Confirm"));
  expect(onConfirm).not.toHaveBeenCalled();
  button.click();
  expect(onConfirm).toHaveBeenCalledOnce();
  render(null, document.body);
});
