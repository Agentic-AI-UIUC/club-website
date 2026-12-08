import { describe, expect, test } from "bun:test";
import {
  dateLabel,
  entriesFor,
  nextBuildNightText,
  sortEntries,
  staleLive,
  type Entry,
} from "./log";

const base = { summary: "", people: [] as string[], links: [] };
const e = (over: Partial<Entry> & Pick<Entry, "id" | "kind" | "title">): Entry => ({ ...base, ...over });

const NOW = new Date("2026-12-06T12:00:00Z");

describe("sortEntries", () => {
  test("dated entries come newest first", () => {
    const out = sortEntries([
      e({ id: "a", kind: "Build night", title: "A", date: "2026-10-12" }),
      e({ id: "b", kind: "Build night", title: "B", date: "2026-11-16" }),
      e({ id: "c", kind: "Talk", title: "C", date: "2026-09-21" }),
    ]);
    expect(out.map((x) => x.id)).toEqual(["b", "a", "c"]);
  });

  test("a term sorts at the start of that term among dated entries", () => {
    const out = sortEntries([
      e({ id: "sep", kind: "Talk", title: "Sep", date: "2026-09-21" }),
      e({ id: "fall", kind: "Client", title: "Fall", term: "Fall 2026" }),
      e({ id: "spring", kind: "Client", title: "Spring", term: "Spring 2026" }),
    ]);
    expect(out.map((x) => x.id)).toEqual(["sep", "fall", "spring"]);
  });

  test("entries with neither date nor term go last, in their original order", () => {
    const out = sortEntries([
      e({ id: "x", kind: "In-house", title: "X" }),
      e({ id: "d", kind: "Talk", title: "D", date: "2026-09-21" }),
      e({ id: "y", kind: "Open source", title: "Y" }),
    ]);
    expect(out.map((x) => x.id)).toEqual(["d", "x", "y"]);
  });

  test("does not mutate its input", () => {
    const input = [
      e({ id: "a", kind: "Talk", title: "A", date: "2026-09-01" }),
      e({ id: "b", kind: "Talk", title: "B", date: "2026-10-01" }),
    ];
    sortEntries(input);
    expect(input.map((x) => x.id)).toEqual(["a", "b"]);
  });
});

describe("dateLabel", () => {
  test("a date in the current year shows month and day", () => {
    expect(dateLabel(e({ id: "a", kind: "Talk", title: "A", date: "2026-11-16" }), NOW)).toBe("Nov 16");
  });

  test("a date in another year includes the year", () => {
    expect(dateLabel(e({ id: "a", kind: "Talk", title: "A", date: "2025-11-16" }), NOW)).toBe("Nov 16, 2025");
  });

  test("a term shows the term", () => {
    expect(dateLabel(e({ id: "a", kind: "Client", title: "A", term: "Fall 2026" }), NOW)).toBe("Fall 2026");
  });

  test("with neither, it shows the kind and never makes up a date", () => {
    expect(dateLabel(e({ id: "a", kind: "In-house", title: "A" }), NOW)).toBe("In-house");
  });

  test("formats in UTC so a date never shifts by a day", () => {
    expect(dateLabel(e({ id: "a", kind: "Talk", title: "A", date: "2026-01-01" }), NOW)).toBe("Jan 1");
  });
});

describe("entriesFor", () => {
  test("returns every entry that lists the person, keeping order", () => {
    const list = [
      e({ id: "a", kind: "Client", title: "A", people: ["anirudh", "syafino"] }),
      e({ id: "b", kind: "Talk", title: "B", people: ["syafino"] }),
      e({ id: "c", kind: "Talk", title: "C", people: ["anirudh"] }),
    ];
    expect(entriesFor("anirudh", list).map((x) => x.id)).toEqual(["a", "c"]);
    expect(entriesFor("nobody", list)).toEqual([]);
  });
});

describe("staleLive", () => {
  test("flags live entries whose until term has ended", () => {
    const list = [
      e({ id: "old", kind: "Client", title: "Old", status: { live: true, until: "Spring 2026" } }),
      e({ id: "now", kind: "Client", title: "Now", status: { live: true, until: "Spring 2027" } }),
      e({ id: "open", kind: "Client", title: "Open", status: { live: true } }),
      e({ id: "done", kind: "Client", title: "Done", status: { live: false, until: "Spring 2026" } }),
    ];
    expect(staleLive(list, NOW).map((x) => x.id)).toEqual(["old"]);
  });

  test("a fall term runs through the end of December", () => {
    const list = [e({ id: "f", kind: "Client", title: "F", status: { live: true, until: "Fall 2026" } })];
    expect(staleLive(list, NOW)).toEqual([]);
    expect(staleLive(list, new Date("2027-01-02T00:00:00Z")).map((x) => x.id)).toEqual(["f"]);
  });
});

describe("nextBuildNightText", () => {
  test("names the day when the next build night is known and still ahead", () => {
    expect(nextBuildNightText("2026-12-07", NOW)).toBe("Monday, Dec 7");
  });

  test("falls back to the standing schedule with no date", () => {
    expect(nextBuildNightText(null, NOW)).toBe(
      "Build nights run Mondays during the semester. Watch the Discord for the next one.",
    );
  });

  test("falls back when the stored date has already passed", () => {
    expect(nextBuildNightText("2026-11-16", NOW)).toBe(
      "Build nights run Mondays during the semester. Watch the Discord for the next one.",
    );
  });
});
