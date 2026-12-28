import { renderToStaticMarkup } from "preact-render-to-string";
import { expect, test } from "vitest";
import { Banner, Facts, Frame, Meter, Stages, Timeline } from "../src/index.ts";

test("the frame marks the current page, and has a skip link that leads to the content", () => {
  const html = renderToStaticMarkup(
    <Frame
      name="Example"
      home="/"
      links={[
        { href: "/a/", label: "A", current: true },
        { href: "/b/", label: "B" },
      ]}
      footer="The end"
    >
      Content
    </Frame>,
  );
  expect(html).toContain('<a class="skip" href="#main">');
  expect(html).toContain('<main id="main">Content</main><footer>The end</footer>');
  expect(html).toContain('<a href="/a/" aria-current="page">A</a><a href="/b/">B</a>');
  // Without a script the switch does nothing, so it stays out of sight.
  expect(html).toMatch(/<button[^>]*role="switch"[^>]* hidden/);
});

test("a banner that asks for attention looks different", () => {
  const banner = (attention: boolean) =>
    renderToStaticMarkup(<Banner title="T" text="x" attention={attention} />);
  expect(banner(true)).toContain('class="banner attention"');
  expect(banner(false)).toContain('class="banner"');
});

test("facts are a list of terms", () => {
  const html = renderToStaticMarkup(
    <Facts facts={[{ label: "Plants", value: "12", detail: "New" }]} />,
  );
  expect(html).toBe(
    '<dl class="facts"><div><dt>Plants</dt><dd><strong>12</strong><span>New</span></dd></div></dl>',
  );
});

test("timeline bars start and end in the right month", () => {
  const html = renderToStaticMarkup(
    <Timeline
      label="History"
      firstYear={2020}
      today={new Date(2023, 6)}
      sections={[
        {
          title: "Work",
          kind: "work",
          entries: [
            { title: "Done", place: "", dates: "", from: [2020, 1], to: [2022, 1] },
            { title: "Now", place: "", dates: "", from: [2022, 1] },
          ],
        },
      ]}
    />,
  );
  // Four years on the axis: 2020 to 2023. July 2023 is 3.5 years in.
  expect(html).toMatch(/--years:\s*4;\s*--now:\s*87\.50%/);
  expect(html).toMatch(/--from:\s*0\.00%;\s*--to:\s*50\.00%/);
  expect(html).toMatch(/--from:\s*50\.00%;\s*--to:\s*87\.50%/);
});

test("the meter fills one square for each part that counts", () => {
  const html = renderToStaticMarkup(<Meter label="parts" count={2} of={5} />);
  expect(html.match(/<i class="full">/g)).toHaveLength(2);
  expect(html.match(/<i /g)).toHaveLength(5);
});

test("every part says in words how far it is", () => {
  const html = renderToStaticMarkup(
    <Stages
      stages={[{ title: "S", parts: [{ title: "P", status: "planned", detail: "D" }] }]}
    />,
  );
  expect(html).toContain('<li class="part-block planned"><span class="status">Not built yet');
});
