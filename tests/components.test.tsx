import { renderToStaticMarkup } from "preact-render-to-string";
import { expect, test } from "vitest";
import {
  Banner,
  Card,
  Drawing,
  Frame,
  Meter,
  PreviousNext,
  ProjectPanel,
  Stages,
  Tags,
  Timeline,
} from "../src/index.ts";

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

test("timeline bars start and end in the right month", () => {
  const html = renderToStaticMarkup(
    <Timeline
      label="History"
      firstYear={2020}
      today={new Date(2023, 6)}
      sections={[
        {
          title: "Work",
          entries: [
            { title: "Done", details: ["Here", "Then"], from: [2020, 1], to: [2022, 1] },
            { title: "Now", href: "/now/", details: [], from: [2022, 1], colour: "red" },
          ],
        },
        { title: "Study", open: true, entries: [{ title: "S", details: [], from: [2021, 1] }] },
      ]}
    />,
  );
  // Four years on the axis: 2020 to 2023. July 2023 is 3.5 years in.
  expect(html).toMatch(/--years:\s*4;\s*--now:\s*87\.50%/);
  expect(html).toMatch(/class="early" style="--from:\s*0\.00%;\s*--to:\s*50\.00%/);
  expect(html).toMatch(
    /class="late" style="--from:\s*50\.00%;\s*--to:\s*87\.50%;\s*--bar:\s*red/,
  );
  expect(html).toContain('<strong><a href="/now/">Now</a></strong>');
  expect(html.match(/class="timeline-bar open"/g)).toHaveLength(1);
  // Without a legend there is no empty line for it.
  expect(html).not.toContain("timeline-key");
});

test("a note never stands on top of the words", () => {
  const note = (year: number): string =>
    renderToStaticMarkup(
      <Timeline
        label="History"
        firstYear={2020}
        today={new Date(2023, 6)}
        sections={[
          {
            title: "Work",
            entries: [{ title: "A", details: ["B"], from: [year, 1], note: "N" }],
          },
        ]}
      />,
    );
  expect(note(2020)).toContain("<span><span>B</span><span>N</span></span>");
  expect(note(2022)).toContain('<p class="timeline-note">N</p>');
});

test("a drawing explains only the lines that are in it", () => {
  const html = renderToStaticMarkup(
    <Drawing
      wide="<svg id='w'></svg>"
      phone="<svg id='p'></svg>"
      statuses={["planned", "simulated", "planned"]}
    />,
  );
  expect(html).toContain("<div class=\"phone\"><svg id='p'></svg></div>");
  expect(html).toContain(
    '<figcaption><span><i class="simulated"></i> works in simulation</span><span><i class="planned"></i> not built yet</span></figcaption>',
  );
});

test("a card leaves out what it does not get", () => {
  const html = renderToStaticMarkup(<Card title="T" text="x" />);
  expect(html).toBe(
    '<article class="panel card"><div class="card-text"><h2>T</h2><p>x</p></div></article>',
  );
});

test("a project panel is named by its title, and can be linked to", () => {
  const html = renderToStaticMarkup(
    <ProjectPanel id="p" title="Project" text="x" progress="1 of 2" stages={[]} />,
  );
  expect(html).toContain('id="p" aria-labelledby="p-title"');
  expect(html).toContain('<h2 id="p-title">Project</h2>');
  expect(html).toContain("<summary>1 of 2</summary>");
});

test("only tags with a link are links", () => {
  const html = renderToStaticMarkup(
    <Tags tags={[{ name: "A" }, { name: "B", link: { label: "here", href: "/b/" } }]} />,
  );
  expect(html).toBe(
    '<ul class="tag-list"><li><strong>A</strong></li><li><a href="/b/"><strong>B</strong> here</a></li></ul>',
  );
});

test("the first page has only a next link", () => {
  const html = renderToStaticMarkup(<PreviousNext next={{ title: "Two", href: "/2/" }} />);
  expect(html).toContain('<a href="/2/" rel="next">');
  expect(html).not.toContain('rel="prev"');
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
