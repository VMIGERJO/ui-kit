import type { ComponentChildren } from "preact";

/** What matters most at this moment. Goes right below the drawing, in the same "stage". */
export function StatusLine({
  title,
  text,
  attention = false,
  children,
}: {
  title: string;
  text: string;
  /** Something is wrong, or needs a decision. */
  attention?: boolean;
  /** A button. */
  children?: ComponentChildren;
}): ComponentChildren {
  return (
    <section className={attention ? "status attention" : "status"} aria-label="Status">
      <p aria-live="polite">
        <strong>{title}</strong> <span>{text}</span>
      </p>
      {children}
    </section>
  );
}

export interface ThingToTry {
  /** Stays the same when the label changes. */
  id: string;
  label: string;
  /** What to watch for. */
  text: string;
  on?: boolean;
  disabled?: boolean;
  run: () => void;
}

/** On a phone the button is in the bar at the bottom, so the page can move without it. */
function showPicture(button: HTMLElement): void {
  if (getComputedStyle(button).position !== "fixed") return;
  button.closest(".beside")?.scrollIntoView();
}

/** At most four. Goes in a "beside" with the chart or map that they change. */
export function TryPanel({
  things,
  status,
  running,
  setRunning,
  startOver,
}: {
  things: ThingToTry[];
  /** The text of the status line, which has no room for it on a phone. */
  status: string;
  running: boolean;
  setRunning: (running: boolean) => void;
  startOver: () => void;
}): ComponentChildren {
  return (
    <section className="panel try" aria-labelledby="try-title">
      <div className="try-head">
        <h2 id="try-title">Try something</h2>
        <div className="row">
          <button type="button" className="plain" onClick={() => setRunning(!running)}>
            {running ? "Pause" : "Continue"}
          </button>
          <button type="button" className="plain" onClick={startOver}>
            Start over
          </button>
        </div>
      </div>
      <p className="status-text small">{status}</p>
      <ul style={{ "--count": things.length }}>
        {things.map(({ id, label, text, on = false, disabled = false, run }, place) => (
          <li key={id} style={{ "--place": place }}>
            <button
              type="button"
              className={on ? "is-on" : "quiet"}
              disabled={disabled}
              onClick={(event) => {
                run();
                showPicture(event.currentTarget);
              }}
            >
              {label}
            </button>
            <span className="muted small">
              <b>{label}: </b>
              {text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Above an opened part: back to the overview, and on to the next part if there is one. */
export function PartPath({
  overview,
  next,
}: {
  overview: () => void;
  next?: { name: string; open: () => void } | undefined;
}): ComponentChildren {
  return (
    <nav className="path" aria-label="Parts">
      <button type="button" className="quiet" onClick={overview}>
        ← Overview
      </button>
      {next && (
        <button type="button" className="quiet" onClick={next.open}>
          Next: {next.name} →
        </button>
      )}
    </nav>
  );
}

export type PartKind = "real" | "stand-in" | "planned";

export interface DemoPart {
  name: string;
  text: string;
  kind: PartKind;
}

const kindText: Record<PartKind, string> = {
  real: "Project code, runs here",
  "stand-in": "Simulated",
  planned: "Not built yet",
};

/** What is built, and what is simulated. */
export function PartList({ parts }: { parts: DemoPart[] }): ComponentChildren {
  return (
    <section className="panel parts" aria-labelledby="parts-title">
      <h2 id="parts-title">What is built so far</h2>
      <ul>
        {parts.map(({ name, text, kind }) => (
          <li key={name} className={`part-block ${kind}`}>
            <strong>{name}</strong>
            <span>{text}</span>
            <span className="kind">{kindText[kind]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
