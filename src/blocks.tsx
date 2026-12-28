import type { ComponentChildren } from "preact";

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

export interface Fact {
  label: string;
  value: ComponentChildren;
  detail: string;
}

export function Facts({ facts }: { facts: Fact[] }): ComponentChildren {
  return (
    <dl className="facts">
      {facts.map(({ label, value, detail }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <strong>{value}</strong>
            <span>{detail}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
