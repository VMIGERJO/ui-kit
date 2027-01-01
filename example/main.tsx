import { render } from "preact";
import { Frame, Title } from "../src/index.ts";
import "../dist/style.css";
import "../dist/demo.css";
import "../dist/app.css";
import "./example.css";
import { samples } from "./samples.tsx";

render(
  <Frame name="UI kit" home="#main" links={[]} footer={<span>Invented examples.</span>}>
    <Title title="Every component">
      Each one is shown in light, then in dark. The switch above changes only the page around
      them.
    </Title>
    {samples.map(({ name, use, show }) => (
      <section key={name} className="component" aria-label={name}>
        <h2>{name}</h2>
        <p className="muted small">
          <code>{use}</code>
        </p>
        <div className="sample light">{show("light")}</div>
        <div className="sample dark">{show("dark")}</div>
      </section>
    ))}
  </Frame>,
  document.body,
);
