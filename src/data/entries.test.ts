import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { events, nextBuildNight } from "./events";
import { people } from "./people";
import { work } from "./work";

const all = [...work, ...events];
const inPublic = (src: string) => existsSync(join(import.meta.dir, "../../public", src));

describe("work and events data", () => {
  test("ids are unique", () => {
    expect(new Set(all.map((e) => e.id)).size).toBe(all.length);
  });

  test("every person id exists", () => {
    for (const entry of all) for (const id of entry.people) expect(people[id]).toBeDefined();
  });

  test("every logo and photo file exists", () => {
    for (const entry of all) {
      if (entry.clientLogo) expect(inPublic(entry.clientLogo)).toBe(true);
      if (entry.photo) expect(inPublic(entry.photo.src)).toBe(true);
    }
  });

  test("every event has a real ISO date", () => {
    for (const event of events) {
      expect(event.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(`${event.date}T00:00:00Z`))).toBe(false);
    }
  });

  test("Instagram embeds point at a post on the club's account feed", () => {
    const withPost = events.filter((e) => e.instagram);
    expect(withPost.length).toBeGreaterThanOrEqual(5);
    for (const e of withPost) expect(e.instagram).toMatch(/^https:\/\/www\.instagram\.com\/p\/[\w-]+\/$/);
  });

  test("no dates were invented for work", () => {
    for (const entry of work) expect(entry.date).toBeUndefined();
  });

  test("only client work carries a Live status", () => {
    for (const entry of all) if (entry.status) expect(entry.kind).toBe("Client");
  });

  test("no future build night is published yet", () => {
    expect(nextBuildNight).toBeNull();
  });

  test("21 archive projects, each with a GitHub link", () => {
    const archive = work.filter((e) => e.kind === "In-house" || e.kind === "Open source");
    expect(archive).toHaveLength(21);
    for (const entry of archive) expect(entry.links.some((l) => l.href.startsWith("https://github.com/"))).toBe(true);
  });
});
