import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { currentTeam, foundingExec, initials, people } from "./people";
import { interestForm, meta, partnerMarks, partnerStories, workedAt } from "./site";

const inPublic = (src: string) => existsSync(join(import.meta.dir, "../../public", src));

describe("people", () => {
  test("seat counts and ids resolve", () => {
    expect(currentTeam).toHaveLength(14);
    expect(foundingExec).toHaveLength(6);
    for (const seat of [...currentTeam, ...foundingExec]) expect(people[seat.id]).toBeDefined();
    expect(new Set([...currentTeam, ...foundingExec].map((s) => s.id)).size).toBe(19);
    expect(people["aarav-mittal"]).toBeUndefined();
  });

  test("17 people have a photo; David Song and Aaron Wang do not", () => {
    expect(Object.values(people).filter((p) => p.photo)).toHaveLength(17);
    expect(people["david-song"]?.photo).toBeUndefined();
    expect(people["aaron-wang"]?.photo).toBeUndefined();
  });

  test("every photo exists under public/", () => {
    for (const p of Object.values(people)) if (p.photo) expect(inPublic(p.photo)).toBe(true);
  });

  test("initials", () => {
    expect(initials("David Song")).toBe("DS");
    expect(initials("Aaron Wang")).toBe("AW");
  });
});

describe("site", () => {
  test("workedAt has 18 logos, biggest names first, all on disk", () => {
    expect(workedAt).toHaveLength(18);
    expect(workedAt.some((w) => w.name === "Illinois")).toBe(false);
    expect(workedAt.slice(0, 3).map((w) => w.name)).toEqual(["Amazon", "NVIDIA", "OpenAI"]);
    for (const w of workedAt) expect(inPublic(w.src)).toBe(true);
  });

  test("every logo links out over https", () => {
    for (const m of [...workedAt, ...partnerMarks]) expect(m.href).toMatch(/^https:\/\//);
  });

  test("every partner mark file exists, in the club's chosen order", () => {
    expect(partnerMarks.slice(0, 5).map((m) => m.name)).toEqual(["Optiver", "VoiceOS", "ChatOverflow", "OpenAI", "Databricks"]);
    for (const m of partnerMarks) {
      if (m.src) expect(inPublic(m.src)).toBe(true);
      if (m.colorSrc) expect(inPublic(m.colorSrc)).toBe(true);
    }
  });

  test("meta covers all six pages with no em or en dashes", () => {
    expect(Object.keys(meta).sort()).toEqual(["index", "join", "partners", "projects", "schedule", "team"]);
    for (const { title, description } of Object.values(meta)) {
      expect(title).not.toMatch(/[–—]/);
      expect(description).not.toMatch(/[–—]/);
    }
  });

  test("interest form fields are Google Form entries", () => {
    for (const f of interestForm.fields) expect(f.name.startsWith("entry.")).toBe(true);
  });

  test("every partner story names a partner on the logo wall", () => {
    const names = new Set(partnerMarks.map((m) => m.name));
    expect(partnerStories.length).toBeGreaterThan(0);
    for (const story of partnerStories) for (const n of story.names) expect(names.has(n)).toBe(true);
  });
});
