# Agentic AI @ UIUC club website

The official website for **Agentic AI @ UIUC**, the largest AI club at the
University of Illinois Urbana-Champaign. The site shows the club's client work
and events, a project archive pulling together the club's in-house
(Agentic-AI-UIUC) and open-source (OpenAgents-Illinois) GitHub work, the current
and alumni exec board, and how to join (Discord and an interest form).

Built with [Astro](https://astro.build) as a static site, with Bun as the
package manager. Six pages, one shared stylesheet, no client-side framework.

## Pages

| File | Purpose |
|------|---------|
| `src/pages/index.astro` | Home page: clients, services, selected work, community, people |
| `src/pages/events.astro` | This semester's build nights, talks and workshops |
| `src/pages/projects.astro` | Past work (video feature, LinkedIn spotlights) and the filterable project archive |
| `src/pages/team.astro` | Current board and members of technical staff, and the founding exec |
| `src/pages/join.astro` | Discord link and membership interest form |
| `src/pages/socials.astro` | Instagram, Discord, LinkedIn and Linktree links |
| `public/styles.css` | Shared design tokens and styles |
| `public/hero-waves.js` | Canvas light-wave animation for the home hero |
| `public/assets/team/` | Board and staff headshots |
| `public/assets/clients/` | Client and partner logos |

Files in `public/` are served from the site root, so `public/assets/logo.png`
is `/assets/logo.png`. Pages build to `events.html`, `join.html` and so on,
which keeps links that already point at those addresses working.

## Setup

Install [Bun](https://bun.sh) and Node 22.23.4 or newer (Astro runs on Node), then:

```bash
bun install
```

Fonts load from Google Fonts, and the YouTube embed on the projects page needs
network access. Everything else is local.

## Usage

```bash
bun run dev       # local dev server with live reload
bun run build     # build the site into dist/
bun run preview   # serve dist/ locally
```

Deployment: Vercel builds and deploys `main` of
`Agentic-AI-UIUC/club-website`. `vercel.json` sets the framework to Astro, and
Vercel installs with Bun because `bun.lock` is committed.

### Editing content

- Events: edit the `.week` blocks in `src/pages/events.astro`.
- Projects: add a card in `src/pages/projects.astro` under `#proj-grid` with a
  `data-cat` matching a filter button.
- Team: add a `.staff` block in `src/pages/team.astro` and drop the headshot
  in `public/assets/team/`.
- Join links: the Discord invite and the Google Form endpoint live in
  `src/pages/join.astro`.

## Contributing

Read `AGENTS.md` before opening a pull request. It covers the writing rules for
site copy, the tooling, and how changes reach the live site.
