import { describe, expect, test } from "bun:test";
import { repoTitle, withCohort } from "./title";

describe("repoTitle", () => {
  test("drops club prefixes and dashes", () => {
    expect(repoTitle("fall-agentic-ai-portfolio-manager")).toBe("Portfolio Manager");
    expect(repoTitle("Agentic-Medical-Voice-Agent")).toBe("Medical Voice Agent");
    expect(repoTitle("Agentic-Food-Finder-Project")).toBe("Food Finder");
    expect(repoTitle("ev-battery-agent")).toBe("EV Battery Agent");
  });
  test("leaves names that are already names", () => {
    expect(repoTitle("UrbanOps")).toBe("UrbanOps");
    expect(repoTitle("f1-strategist.ai")).toBe("F1 Strategist.ai");
  });
});

describe("withCohort", () => {
  test("names the cohort only where two projects share a title", () => {
    const out = withCohort([
      { title: "Agentic-Equity-Analyst", summary: "Built by the spring cohort." },
      { title: "fall-agentic-ai-equity-analyst", summary: "The fall cohort's take." },
      { title: "market-pulse", summary: "A terminal dashboard." },
    ]);
    expect(out.map((o) => o.title)).toEqual(["Equity Analyst, spring cohort", "Equity Analyst, fall cohort", "Market Pulse"]);
  });
});
