import type { ComponentChildren } from "preact";
import { ConfirmButton, IconButton } from "../src/app.tsx";
import { PartList, PartPath, StatusLine } from "../src/demo.tsx";
import {
  Banner,
  Card,
  Drawing,
  Folded,
  Meter,
  PreviousNext,
  ProjectPanel,
  type Stage,
  Stages,
  Tags,
  Timeline,
  type TimelineSection,
  Title,
  TopBar,
} from "../src/index.ts";

const colours =
  "ground panel inset text muted line data second accent on-accent banner on-banner danger blue orange".split(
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
    entries: [
      { title: "Baker", details: ["Corner Bakery", "March 2023 to now"], from: [2023, 3] },
    ],
  },
  {
    title: "Education",
    open: true,
    entries: [
      {
        title: "Bread and pastry",
        details: ["Example School", "September 2020 to June 2022"],
        from: [2020, 9],
        to: [2022, 6],
        colour: "var(--second)",
        note: "In the evening",
      },
    ],
  },
];

/** A probe in the soil, a wire, and a valve that is not built yet. */
const plantDrawing = (width: number): string => {
  const right = width - 130;
  return `<svg viewBox="0 0 ${width} 130" role="img" aria-label="A soil probe with a wire to a valve. Not built yet: the valve.">
    <g class="is-simulated">
      <rect class="soft" x="20" y="50" width="110" height="50" />
      <path class="line wire" d="M75 75V25H${width / 2}" />
      <circle class="probe" cx="75" cy="75" r="6" />
      <text x="20" y="122">Soil probe</text>
    </g>
    <g class="is-planned">
      <rect class="shape" x="${right}" y="50" width="110" height="50" />
      <path class="line" d="M${width / 2} 25H${right + 55}V50" />
      <text x="${right}" y="122">Valve</text>
    </g>
  </svg>`;
};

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
    use: 'button, .button, button class="blue", "quiet", "plain", "danger" or "link"',
    show: () => (
      <div className="panel row">
        <button type="button">Button</button>
        <a className="button" href="#main">
          Link as a button
        </a>
        <button type="button" className="blue">
          Blue
        </button>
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
    name: "Panel",
    use: 'class="panel"',
    show: () => (
      <section className="panel">
        <h2>A panel</h2>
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
    name: "Fold-out block",
    use: "<Folded>",
    show: () => (
      <Folded title="How often to water">
        <section className="panel">
          <p>Basil daily, mint every other day.</p>
        </section>
      </Folded>
    ),
  },
  {
    name: "Tags",
    use: "<Tags>",
    show: () => (
      <div className="panel">
        <Tags
          tags={[
            { name: "Basil" },
            { name: "Mint", link: { label: "Kitchen window", href: "#main" } },
          ]}
        />
      </div>
    ),
  },
  {
    name: "Previous and next page",
    use: "<PreviousNext>",
    show: () => (
      <PreviousNext
        previous={{ title: "Sowing", href: "#main" }}
        next={{ title: "Harvesting", href: "#main" }}
      />
    ),
  },
  {
    name: "Cards with a picture and buttons",
    use: '<Card>, in class="cards"',
    show: () => (
      <div className="cards">
        {["Herb box", "Window garden"].map((title) => (
          <Card
            key={title}
            title={title}
            text="Waters itself when the soil is dry."
            note="1 of 2 parts work in simulation."
            picture={
              <div className="drawing">
                <div
                  className="phone"
                  dangerouslySetInnerHTML={{ __html: plantDrawing(390) }}
                />
              </div>
            }
          >
            <a className="button" href="#main">
              Try it
            </a>
            <a href="#main">About it</a>
          </Card>
        ))}
      </div>
    ),
  },
  {
    name: "Project with a system drawing",
    use: "<ProjectPanel> and <Drawing>",
    show: (mode) => (
      <ProjectPanel
        id={`herb-box-${mode}`}
        title="Herb box"
        text="Waters itself when the soil is dry."
        links={<p className="not-yet">Demo: not online yet</p>}
        drawing={
          <Drawing
            wide={plantDrawing(900)}
            phone={plantDrawing(390)}
            statuses={["simulated", "planned"]}
          />
        }
        progress="Progress: 1 of 2 parts work in simulation"
        stages={stages}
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
        legend={[{ label: "Work" }, { label: "Study", colour: "var(--second)", open: true }]}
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

const forDemos: Sample[] = [
  {
    name: "Demo: status line and parts",
    use: "<StatusLine>, <PartPath> and <PartList> from /demo, with demo.css",
    show: () => (
      <>
        <StatusLine title="All plants are fine" text="The last check was an hour ago." />
        <StatusLine title="The tank is empty" text="Fill it before tonight." attention>
          <button type="button">I filled it</button>
        </StatusLine>
        <PartPath overview={() => {}} next={{ name: "Valve", open: () => {} }} />
        <PartList
          parts={[
            { name: "Schedule", text: "Picks a time to water", kind: "real" },
            { name: "Soil probe", text: "Dries out slowly", kind: "stand-in" },
            { name: "Valve", text: "Opens and closes the tap", kind: "planned" },
          ]}
        />
      </>
    ),
  },
];

const forApps: Sample[] = [
  {
    name: "App: list with buttons",
    use: '<IconButton> and <ConfirmButton> from /app, and table class="list", with app.css',
    show: () => (
      <section className="panel">
        <table className="list">
          <tbody>
            {["Basil", "Mint"].map((plant) => (
              <tr key={plant}>
                <td>
                  {plant}
                  <small>Kitchen window</small>
                </td>
                <td className="align-right">
                  <IconButton icon="edit" label="Edit" subject={plant} />{" "}
                  <ConfirmButton label="Remove" subject={plant} onConfirm={() => {}} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    ),
  },
  {
    name: "App: steps with a code",
    use: 'ol class="steps", span class="shown-code", form class="inline"',
    show: () => (
      <section className="panel">
        <ol className="steps">
          <li>
            Open the app on your phone.
            <span className="shown-code">ABCD 2345</span>
          </li>
          <li>
            <form className="inline">
              <label className="field">
                Code on your phone
                <input className="code" defaultValue="EFGH6789" />
              </label>
              <button type="button">Connect</button>
            </form>
          </li>
        </ol>
      </section>
    ),
  },
];

export const samples: Sample[] = [...values, ...components, ...forDemos, ...forApps];
