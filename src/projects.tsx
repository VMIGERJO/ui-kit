import type { ComponentChildren } from "preact";
import { type Stage, Stages, type Status, statusText } from "./parts.tsx";

const lineOrder: Status[] = ["proven", "simulated", "building", "planned"];

/**
 * A drawing in two sizes, of which the stylesheet shows one, with what its lines mean. Both are
 * SVG text that goes into the page as it is, so use only drawings of your own.
 */
export function Drawing({
  wide,
  phone,
  statuses,
}: {
  wide: string;
  phone: string;
  /** The ones that are in the drawing. */
  statuses: Iterable<Status>;
}): ComponentChildren {
  const used = new Set(statuses);
  return (
    <figure className="drawing">
      {/* Only one of the two shows, so a screen reader reads its label once. */}
      <div className="wide" dangerouslySetInnerHTML={{ __html: wide }} />
      <div className="phone" dangerouslySetInnerHTML={{ __html: phone }} />
      <figcaption>
        {lineOrder
          .filter((s) => used.has(s))
          .map((status) => (
            <span key={status}>
              <i className={status} /> {statusText[status].toLowerCase()}
            </span>
          ))}
      </figcaption>
    </figure>
  );
}

/** A picture, a few words and buttons. Goes in an element with the class "cards". */
export function Card({
  title,
  picture,
  text,
  note,
  children,
}: {
  title: string;
  picture?: ComponentChildren;
  text: ComponentChildren;
  /** Smaller, below the text. */
  note?: ComponentChildren;
  /** Buttons and links. */
  children?: ComponentChildren;
}): ComponentChildren {
  return (
    <article className="panel card">
      {picture && <div className="card-picture">{picture}</div>}
      <div className="card-text">
        <h2>{title}</h2>
        <p>{text}</p>
        {note && <p className="card-note">{note}</p>}
      </div>
      {children && <div className="card-links">{children}</div>}
    </article>
  );
}

/** One project with its drawing. Its stages open below that. */
export function ProjectPanel({
  id,
  title,
  text,
  links,
  drawing,
  progress,
  stages,
}: {
  /** The page can link to it. */
  id: string;
  title: string;
  text: ComponentChildren;
  links?: ComponentChildren;
  drawing?: ComponentChildren;
  /** The line that opens the stages. */
  progress: string;
  stages: Stage[];
}): ComponentChildren {
  return (
    <section className="panel project" id={id} aria-labelledby={`${id}-title`}>
      <div className="project-head">
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{text}</p>
        </div>
        {links && <div className="project-links">{links}</div>}
      </div>
      {drawing}
      <details className="project-progress">
        <summary>{progress}</summary>
        <Stages stages={stages} />
      </details>
    </section>
  );
}
