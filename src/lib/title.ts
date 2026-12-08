// repo names read as titles: drop the club prefixes, the dashes and a trailing "project"
export function repoTitle(repo: string): string {
  return repo
    .replace(/^(fall-)?(agentic-ai-|agentic-)?/i, "")
    .replace(/-project$/i, "")
    .split(/[-_\s]+/)
    .map((w) => (/^(ai|ev)$/i.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

// two cohorts' versions of one project share a title; the summary says which cohort built each
export function withCohort<T extends { title: string; summary?: string }>(items: T[]): T[] {
  const titles = items.map((i) => repoTitle(i.title));
  return items.map((item, i) => {
    const cohort = item.summary?.match(/\b(spring|fall) cohort/i)?.[1]?.toLowerCase();
    const shared = titles.filter((t) => t === titles[i]).length > 1;
    return { ...item, title: shared && cohort ? `${titles[i]}, ${cohort} cohort` : titles[i] };
  });
}
