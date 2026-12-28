import { type ComponentChildren, type CSSProperties, Fragment } from "preact";

export type YearMonth = [year: number, month: number];

export interface TimelineEntry {
  title: string;
  place: string;
  /** Shown as written. */
  dates: string;
  from: YearMonth;
  /** No end means it is still going on. */
  to?: YearMonth;
}

export interface TimelineSection {
  title: string;
  /** Work has filled bars, study has open ones. */
  kind: "work" | "study";
  entries: TimelineEntry[];
}

interface Scale {
  now: number;
  years: number[];
  place: (year: number) => string;
}

const toYears = ([year, month]: YearMonth): number => year + (month - 1) / 12;

function makeScale(firstYear: number, today: Date): Scale {
  const now = toYears([today.getFullYear(), today.getMonth() + 1]);
  const lastYear = Math.floor(now) + 1;
  return {
    now,
    years: Array.from({ length: lastYear - firstYear }, (_, i) => firstYear + i),
    place: (year) => `${(((year - firstYear) / (lastYear - firstYear)) * 100).toFixed(2)}%`,
  };
}

function Row({
  entry,
  scale,
  kind,
}: {
  entry: TimelineEntry;
  scale: Scale;
  kind: string;
}): ComponentChildren {
  const bar = {
    "--from": scale.place(toYears(entry.from)),
    "--to": scale.place(entry.to ? toYears(entry.to) : scale.now),
  } as CSSProperties;
  return (
    <li>
      <div className="entry">
        <strong>{entry.title}</strong>
        <span>{entry.place}</span>
        <span className="muted">{entry.dates}</span>
      </div>
      <div className="track" aria-hidden="true">
        <div className={`bar ${kind}`} style={bar} />
      </div>
    </li>
  );
}

/** Rows with a bar each, on one shared axis of years. A dashed line marks today. */
export function Timeline({
  label,
  firstYear,
  today,
  sections,
}: {
  /** Names the whole chart for a screen reader. */
  label: string;
  firstYear: number;
  today: Date;
  sections: TimelineSection[];
}): ComponentChildren {
  const scale = makeScale(firstYear, today);
  const style = {
    "--years": scale.years.length,
    "--now": scale.place(scale.now),
  } as CSSProperties;
  return (
    <section className="panel timeline" style={style} aria-label={label}>
      <div className="axis" aria-hidden="true">
        {scale.years.map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
      {sections.map(({ title, kind, entries }) => (
        <Fragment key={title}>
          <h2>{title}</h2>
          <ol>
            {entries.map((e) => (
              <Row key={e.title} entry={e} scale={scale} kind={kind} />
            ))}
          </ol>
        </Fragment>
      ))}
    </section>
  );
}
