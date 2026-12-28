import type { ComponentChildren } from "preact";
import {
  Banner,
  Facts,
  Meter,
  type Stage,
  Stages,
  Timeline,
  type TimelineSection,
  Title,
  TopBar,
} from "../src/index.ts";

const colours =
  "ground panel inset text muted line data second accent on-accent banner on-banner danger".split(
    " ",
  );
const sizes = "tiny caption small compact label strong heading lead title".split(" ");

const stages: Stage[] = [
  {
    title: "Measure",
    parts: [
      { title: "Soil probe", status: "proven", detail: "Reads how wet the soil is" },
      { title: "Light sensor", status: "simulated", detail: "Counts hours of sun" },
    ],
  },
  {
    title: "Decide",
    parts: [{ title: "Schedule", status: "building", detail: "Picks a time to water" }],
  },
  {
    title: "Act",
    parts: [{ title: "Valve", status: "planned", detail: "Opens and closes the tap" }],
  },
];

const history: TimelineSection[] = [
  {
    title: "Work",
    kind: "work",
    entries: [
      { title: "Baker", place: "Corner Bakery", dates: "March 2023 to now", from: [2023, 3] },
    ],
  },
  {
    title: "Education",
    kind: "study",
    entries: [
      {
        title: "Bread and pastry",
        place: "Example School",
        dates: "September 2020 to June 2022",
        from: [2020, 9],
        to: [2022, 6],
      },
    ],
  },
];

export interface Sample {
  name: string;
  /** How to use it: a component, or classes for a page with only the stylesheet. */
  use: string;
  /** The mode keeps radio buttons of the two copies apart. */
  show: (mode: "light" | "dark") => ComponentChildren;
}

const values: Sample[] = [
  {
    name: "Colours",
    use: "var(--data)",
    show: () => (
      <div className="swatches">
        {colours.map((c) => (
          <div key={c}>
            <i style={{ background: `var(--${c})` }} />
            --{c}
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Text sizes",
    use: "var(--size-small)",
    show: () => (
      <div className="panel">
        {sizes.map((s) => (
          <p key={s} style={{ fontSize: `var(--size-${s})` }}>
            --size-{s}
          </p>
        ))}
      </div>
    ),
  },
];

const components: Sample[] = [
  {
    name: "Top bar, with the light and dark switch",
    use: "<Frame> or <TopBar>",
    show: () => (
      <TopBar
        name="Example site"
        home="#main"
        links={[
          { href: "#one", label: "First page", current: true },
          { href: "#two", label: "Second page" },
        ]}
      />
    ),
  },
  { name: "Title", use: "<Title>", show: () => <Title title="A page">What it is about</Title> },
  {
    name: "Buttons",
    use: 'button, .button, button class="quiet", "plain", "danger" or "link"',
    show: () => (
      <div className="panel row">
        <button type="button">Button</button>
        <a className="button" href="#main">
          Link as a button
        </a>
        <button type="button" className="quiet">
          Quiet
        </button>
        <button type="button" className="plain">
          Plain
        </button>
        <button type="button" className="danger">
          Danger
        </button>
        <button type="button" aria-pressed="true">
          Pressed
        </button>
        <button type="button" disabled>
          Disabled
        </button>
        <button type="button" className="link">
          Looks like a link
        </button>
      </div>
    ),
  },
  {
    name: "Fields",
    use: 'label class="field", input and select',
    show: () => (
      <div className="panel sample-fields">
        <label className="field">
          Name
          <input defaultValue="Basil" />
        </label>
        <label className="field">
          Kind
          <select>
            <option>Herb</option>
            <option>Flower</option>
          </select>
        </label>
        <label className="field">
          Planted on
          <input type="date" defaultValue="2026-04-01" />
        </label>
        <label>
          <input type="checkbox" defaultChecked /> Needs shade
        </label>
      </div>
    ),
  },
  {
    name: "One choice out of a few",
    use: 'fieldset class="choice"',
    show: (mode) => (
      <div className="panel">
        <fieldset className="choice">
          <legend>Water</legend>
          {["Daily", "Weekly", "Monthly"].map((label, i) => (
            <label key={label}>
              <input type="radio" name={`water-${mode}`} defaultChecked={i === 0} />
              {label}
            </label>
          ))}
        </fieldset>
      </div>
    ),
  },
  {
    name: "Card",
    use: 'class="panel"',
    show: () => (
      <section className="panel">
        <h2>A card</h2>
        <p>
          Text with <a href="#main">a link</a> and <code>some code</code>.
        </p>
        <p className="muted small">Small, muted text.</p>
      </section>
    ),
  },
  {
    name: "Banner",
    use: "<Banner>, with attention when something is wrong",
    show: () => (
      <>
        <Banner title="All plants are fine" text="The last check was an hour ago.">
          <a className="button" href="#main">
            See the plants
          </a>
        </Banner>
        <Banner title="The tank is empty" text="Fill it before tonight." attention>
          <button type="button">I filled it</button>
        </Banner>
      </>
    ),
  },
  {
    name: "Facts",
    use: "<Facts>",
    show: () => (
      <Facts
        facts={[
          { label: "Plants", value: "12", detail: "Three are new" },
          { label: "Water", value: "4.5 litres", detail: "Used this week" },
        ]}
      />
    ),
  },
  {
    name: "Table",
    use: 'table, in class="wide" so it can scroll',
    show: () => (
      <div className="panel wide">
        <table>
          <thead>
            <tr>
              <th scope="col">Plant</th>
              <th scope="col" className="align-right">
                Water
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Basil</td>
              <td className="align-right">120 ml</td>
            </tr>
            <tr>
              <td>Mint</td>
              <td className="align-right">95 ml</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    name: "Code",
    use: "pre and code",
    show: () => (
      <pre>
        <code>{"if (soil.isDry()) {\n  valve.open();\n}"}</code>
      </pre>
    ),
  },
  {
    name: "Timeline",
    use: "<Timeline>",
    show: () => (
      <Timeline
        label="Example history"
        firstYear={2019}
        today={new Date(2026, 5)}
        sections={history}
      />
    ),
  },
  {
    name: "Built and not built yet",
    use: "<Meter> and <Stages>",
    show: () => (
      <section className="panel sample-parts">
        <div className="meters">
          <Meter label="parts work in simulation" count={2} of={4} />
          <Meter label="parts proven on hardware" count={1} of={4} />
        </div>
        <Stages stages={stages} />
      </section>
    ),
  },
];

export const samples: Sample[] = [...values, ...components];
