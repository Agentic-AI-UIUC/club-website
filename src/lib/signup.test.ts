import { describe, expect, test } from "bun:test";
import { accepted, formFields, MAX_BODY } from "./signup";

describe("formFields", () => {
  test("keeps the form's own fields and drops everything else", () => {
    const out = formFields("entry.1332259574=Ada&entry.688562147=ada%40illinois.edu&evil=1");
    expect(out?.get("entry.1332259574")).toBe("Ada");
    expect(out?.get("entry.688562147")).toBe("ada@illinois.edu");
    expect(out?.has("evil")).toBe(false);
  });
  test("refuses an oversized body", () => {
    expect(formFields("entry.1332259574=" + "a".repeat(MAX_BODY))).toBeNull();
  });
  test("trims a very long answer", () => {
    expect(formFields("entry.1791381479=" + "b".repeat(5_000))?.get("entry.1791381479")?.length).toBe(1_000);
  });
});

describe("accepted", () => {
  test("a 200 confirmation page counts as recorded", () => {
    expect(accepted(200, "<html>Your response has been recorded.</html>")).toBe(true);
  });
  test("a closed form, a sign-in wall or an error does not", () => {
    expect(accepted(200, "<html>This form is no longer accepting responses</html>")).toBe(false);
    expect(accepted(200, '<a href="https://docs.google.com/forms/closedform">')).toBe(false);
    expect(accepted(302, "")).toBe(false);
    expect(accepted(400, "Bad Request")).toBe(false);
  });
});
