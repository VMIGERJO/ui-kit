import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

/** The heading of a page, with a line or two below it. */
export function Title({
  title,
  children,
}: {
  title: string;
  children?: ComponentChildren;
}): ComponentChildren {
  return (
    <div className="title">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

/** The one thing on a page that matters most. */
export function Banner({
  title,
  text,
  attention = false,
  live = false,
  children,
}: {
  title: string;
  text: ComponentChildren;
  /** Something is wrong, or needs a decision. */
  attention?: boolean;
  /** Reads changes aloud to people who use a screen reader. */
  live?: boolean;
  /** Buttons or links. */
  children?: ComponentChildren;
}): ComponentChildren {
  return (
    <section className={attention ? "banner attention" : "banner"} aria-label="Status">
      <div aria-live={live ? "polite" : undefined}>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {children}
    </section>
  );
}

/** Content that is drawn only once someone opens it. Needs Preact in the browser. */
export function Folded({
  title,
  children,
}: {
  title: string;
  children: ComponentChildren;
}): ComponentChildren {
  const [open, setOpen] = useState(false);
  return (
    <details className="folded" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{title}</summary>
      {open && children}
    </details>
  );
}

export interface Tag {
  name: string;
  /** Makes the tag a link, with a few words on where it leads. */
  link?: { label: string; href: string } | undefined;
}

export function Tags({ tags }: { tags: Tag[] }): ComponentChildren {
  return (
    <ul className="tag-list">
      {tags.map(({ name, link }) => (
        <li key={name}>
          {link ? (
            <a href={link.href}>
              <strong>{name}</strong> {link.label}
            </a>
          ) : (
            <strong>{name}</strong>
          )}
        </li>
      ))}
    </ul>
  );
}

export interface Neighbour {
  title: string;
  href: string;
}

/** Links to the pages before and after this one. */
export function PreviousNext({
  previous,
  next,
}: {
  previous?: Neighbour | undefined;
  next?: Neighbour | undefined;
}): ComponentChildren {
  return (
    <nav className="previous-next" aria-label="Previous and next">
      {previous && (
        <a href={previous.href} rel="prev">
          <span className="muted">Previous</span>
          {previous.title}
        </a>
      )}
      {next && (
        <a href={next.href} rel="next">
          <span className="muted">Next</span>
          {next.title}
        </a>
      )}
    </nav>
  );
}
