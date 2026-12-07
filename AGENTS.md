# Agent rules for the club website

## Writing

Run every piece of text that ships on the site through the `humanizer` skill before it lands: headlines, section copy, buttons, project and event blurbs, alt text, page titles and meta descriptions. The README and PR descriptions get the same pass.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): description` in the imperative mood, under 72 characters, with types like `feat`, `fix`, `docs` and `chore`.

If the skill isn't installed, install it first (commands from the [humanizer README](https://github.com/blader/humanizer#installation)):

```bash
# Claude Code (2.1.142 or newer), inside a session
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer

# Claude Code (older), Codex, or any other agent the Skills CLI supports
bunx skills add blader/humanizer --global --agent claude-code   # or --agent codex, or --agent '*'
```

`npx` works in place of `bunx`. Keep `--global` so the skill files don't land in this repo.

The rules it enforces, in short:

- No em or en dashes.
- No "not X but Y" contrasts, one-line closers, forced lists of three, or stock phrases.
- Keep every fact, name, number and date. Never invent figures, quotes, dates, employers or clients.
- Quoted posts (Instagram, LinkedIn) and proper names stay as written.

## Code

Write a comment only when the code can't explain itself, usually to say why something is done, and keep it to one short line. Skip comments that repeat what the code does, and delete commented-out code.

## Tooling

Use Bun, not npm: `bun install`, `bun run dev`, `bun run build`, `bun run test`. Commit `bun.lock`.

## Facts that are easy to get wrong

- Build nights are Mondays: each one centers on a new AI tool (a company's platform or a new model) and students build AI agents and software with it. There are no lectures.
- Push a branch to `Agentic-AI-UIUC/club-website` and open a pull request against `main`. A merge to `main` deploys the live site through Vercel, so changes reach it only through pull requests.
