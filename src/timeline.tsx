import { type ComponentChildren, Fragment } from "preact";

export type YearMonth = readonly [year: number, month: number];

export interface TimelineEntry {
  title: string;
  /** Makes the title a link. */
  href?: string | undefined;
  /** Shown as written, such as a place and dates. */
  details: string[];
  from: YearMonth;
  /** No end means it is still going on. */
  to?: YearMonth | undefined;
  /** A CSS colour for the bar. Without it, the bar has the colour --mark. */
  colour?: string | undefined;
  /** A few words after the bar, or after the details where those stand there. */
  note?: string | undefined;
}

export interface TimelineSection {
  title: string;
  /** Bars with only an outline. */
  open?: boolean;
  entries: TimelineEntry[];
}

export interface TimelineKey {
  label: string;
  colour?: string;
  open?: boolean;
}

interface Scale {
  now: number;
  years: number[];
  /** How far along the axis, in percent. */
  place: (year: number) => number;
}

const toYears = ([year, month]: YearMonth): number => year + (month - 1) / 12;
const percent = (value: number): string => `${value.toFixed(2)}%`;

function makeScale(firstYear: number, today: Date): Scale {
  const now = toYears([today.getFullYear(), today.getMonth() + 1]);
  const count = Math.floor(now) + 1 - firstYear;
  return {
    now,
    years: Array.from({ length: count }, (_, i) => firstYear + i),
    place: (year) => ((year - firstYear) / count) * 100,
  };
}

function Row({
  entry,
  scale,
  open,
}: {
  entry: TimelineEntry;
  scale: Scale;
  open: boolean;
}): ComponentChildren {
  const { title, href, details, colour, note } = entry;
  const from = scale.place(toYears(entry.from));
  const to = scale.place(entry.to ? toYears(entry.to) : scale.now);
  // The words go where the chart has room: before a late bar, after an early one.
  const late = from > 45;
  // After an early bar the note has no place of its own.
  const words = note && !late ? [...details, note] : details;
  const style = { "--from": percent(from), "--to": percent(to), "--bar": colour };
  return (
    <li className={late ? "late" : "early"} style={style}>
      <div className="timeline-words">
        <strong>{href ? <a href={href}>{title}</a> : title}</strong>
        <span>
          {words.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </span>
      </div>
      <div className={open ? "timeline-bar open" : "timeline-bar"} aria-hidden="true" />
      {note && late && <p className="timeline-note">{note}</p>}
    </li>
  );
}

/** Rows with a bar each, on one shared axis of years. A dashed line marks today. */
export function Timeline({
  label,
  firstYear,
  today,
  sections,
  legend = [],
}: {
  /** Names the whole chart for a screen reader. */
  label: string;
  firstYear: number;
  today: Date;
  sections: TimelineSection[];
  /** What the colours and outlines mean. */
  legend?: TimelineKey[];
}): ComponentChildren {
  const scale = makeScale(firstYear, today);
  const style = {
    "--years": scale.years.length,
    "--now": percent(scale.place(scale.now)),
  };
  return (
    <section className="panel timeline" style={style} aria-label={label}>
      {legend.length > 0 && (
        <p className="timeline-key">
          {legend.map((key) => (
            <span key={key.label}>
              <i className={key.open ? "open" : undefined} style={{ "--bar": key.colour }} />{" "}
              {key.label}
            </span>
          ))}
        </p>
      )}
      <div className="timeline-years" aria-hidden="true">
        {scale.years.map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
      <div className="timeline-rows">
        {sections.map(({ title, open = false, entries }) => (
          <Fragment key={title}>
            <h2>{title}</h2>
            <ol>
              {entries.map((e) => (
                <Row key={e.title} entry={e} scale={scale} open={open} />
              ))}
            </ol>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
