import type { ComponentChildren } from "preact";

export type Status = "planned" | "building" | "simulated" | "proven";

export interface Part {
  title: string;
  status: Status;
  detail: string;
}

export interface Stage {
  title: string;
  parts: Part[];
}

export const statusText: Record<Status, string> = {
  planned: "Not built yet",
  building: "Being built",
  simulated: "Works in simulation",
  proven: "Proven on hardware",
};

/** One square for each part, filled for those that count. */
export function Meter({
  label,
  count,
  of,
}: {
  label: string;
  count: number;
  of: number;
}): ComponentChildren {
  return (
    <div className="meter">
      <span>
        <strong>
          {count} of {of}
        </strong>{" "}
        {label}
      </span>
      <span className="squares" aria-hidden="true">
        {Array.from({ length: of }, (_, i) => (
          <i key={i} className={i < count ? "full" : ""} />
        ))}
      </span>
    </div>
  );
}

/** A list item that shows one part and how far it is. */
export function PartBlock({ part }: { part: Part }): ComponentChildren {
  return (
    <li className={`part-block ${part.status}`}>
      <span className="status">{statusText[part.status]}</span>
      <strong>{part.title}</strong>
      <span>{part.detail}</span>
    </li>
  );
}

/** Stages from left to right with arrows between them, and their parts below. */
export function Stages({ stages }: { stages: Stage[] }): ComponentChildren {
  return (
    <ol className="stages">
      {stages.map((stage) => (
        <li key={stage.title}>
          <h3>{stage.title}</h3>
          <ul>
            {stage.parts.map((p) => (
              <PartBlock key={p.title} part={p} />
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
