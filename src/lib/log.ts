export type Kind =
  | "Client"
  | "In-house"
  | "Open source"
  | "Build night"
  | "Talk"
  | "Workshop"
  | "Hackathon"
  | "Q&A"
  | "Recognition"
  | "Competition";

export type Domain = "Finance" | "Healthcare" | "Sports" | "Campus" | "Lifestyle" | "Infra & Data";

export interface Link {
  label: string;
  href: string;
}

export interface Photo {
  src: string;
  alt: string;
}

export interface Entry {
  id: string;
  // ISO day in UTC, e.g. "2026-11-16".
  date?: string;
  // "Fall 2026", for work with no single date.
  term?: string;
  kind: Kind;
  domain?: Domain;
  title: string;
  client?: string;
  /** A white logo file; log rows sit on the dark background and show it as is. */
  clientLogo?: string;
  /** An Instagram post URL; the record shows the post instead of a photo. */
  instagram?: string;
  /** Featured as a card on the home page. */
  highlight?: boolean;
  backedBy?: string;
  summary: string;
  quote?: { text: string; source: string };
  // Ids from src/data/people.ts.
  people: string[];
  links: Link[];
  photo?: Photo;
  guests?: number;
  // Client work only; officers flip `live` when an engagement ends.
  status?: { live: boolean; until?: string };
}

const DAY = 86_400_000;

// Spring Jan to May, Summer Jun to mid-Aug, Fall late Aug to Dec.
const TERM_START: Record<string, [number, number]> = { Spring: [0, 1], Summer: [5, 1], Fall: [7, 20] };
const TERM_END: Record<string, [number, number]> = { Spring: [4, 31], Summer: [7, 15], Fall: [11, 31] };

function termDate(term: string, table: Record<string, [number, number]>): number | undefined {
  const m = /^(Spring|Summer|Fall) (\d{4})$/.exec(term.trim());
  if (!m) return undefined;
  const [month, day] = table[m[1]];
  return Date.UTC(Number(m[2]), month, day);
}

function dayValue(iso: string): number {
  return Date.parse(`${iso}T00:00:00Z`);
}

function sortKey(entry: Entry): number | undefined {
  if (entry.date) return dayValue(entry.date);
  if (entry.term) return termDate(entry.term, TERM_START);
  return undefined;
}

export function sortEntries(entries: readonly Entry[]): Entry[] {
  return entries
    .map((entry, index) => ({ entry, index, key: sortKey(entry) }))
    .sort((a, b) => {
      if (a.key === undefined && b.key === undefined) return a.index - b.index;
      if (a.key === undefined) return 1;
      if (b.key === undefined) return -1;
      return b.key - a.key || a.index - b.index;
    })
    .map((x) => x.entry);
}

const monthDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const monthDayYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function dateLabel(entry: Entry, now: Date): string {
  if (entry.date) {
    const d = new Date(dayValue(entry.date));
    return d.getUTCFullYear() === now.getUTCFullYear() ? monthDay.format(d) : monthDayYear.format(d);
  }
  return entry.term ?? entry.kind;
}

export function entriesFor(personId: string, entries: readonly Entry[]): Entry[] {
  return entries.filter((entry) => entry.people.includes(personId));
}

export function staleLive(entries: readonly Entry[], now: Date): Entry[] {
  return entries.filter((entry) => {
    if (!entry.status?.live || !entry.status.until) return false;
    const end = termDate(entry.status.until, TERM_END);
    return end !== undefined && now.getTime() >= end + DAY;
  });
}

const STANDING_SCHEDULE = "Build nights run Mondays during the semester. Watch the Discord for the next one.";
const weekdayMonthDay = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function nextBuildNightText(next: string | null | undefined, now: Date): string {
  if (!next) return STANDING_SCHEDULE;
  const day = dayValue(next);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  if (Number.isNaN(day) || day < today) return STANDING_SCHEDULE;
  return weekdayMonthDay.format(new Date(day));
}
