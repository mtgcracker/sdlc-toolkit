# CLAUDE.md — contributor guide for the SDLC Toolkit repo

> This file is guidance for developing **this toolkit repo itself**. It is *not* the file that ships to
> users — that one lives at `template/CLAUDE.md`. Don't confuse the two.

## What this repo is

A Claude Code plugin (and copy-able template) that guides a professional SDLC workflow. The plugin under
`plugins/sdlc-toolkit/` is the **single source of truth**; `template/` is generated from it.

## Layout

- `plugins/sdlc-toolkit/` — the plugin. Edit components here.
  - `agents/*.md` — subagents (frontmatter: `name`, `description`, `tools`, `model: inherit`).
  - `commands/*.md` — slash commands (frontmatter: `description`, `argument-hint`, `allowed-tools`).
  - `skills/<name>/SKILL.md` — skills (frontmatter: `name`, `description`).
  - `hooks/` — `hooks.json` + Node handlers (`_lib.mjs` shared helpers).
- `template/` — generated fork-and-copy starter. **Do not hand-edit** `template/.claude/`; edit the plugin
  and run the sync script. `template/CLAUDE.md` is the exception — it is authored by hand.
- `.claude-plugin/marketplace.json` — marketplace manifest.
- `scripts/sync-template.mjs` — regenerates `template/` from the plugin.
- `docs/` — methodology.

## The one rule that matters

**After editing anything under `plugins/sdlc-toolkit/`, run the sync and commit the result:**

```
node scripts/sync-template.mjs
```

CI (and reviewers) should verify `template/` has no drift — `git status` must be clean after syncing.

## Conventions

- Keep components stack-agnostic. Concrete commands belong in a consuming project's `sdlc.config.json`,
  never hard-coded into a component.
- Hooks must stay **advisory and fail-open**: never block the user, and no-op on any error or missing
  config. Node standard library only — no dependencies.
- Follow the very practices this toolkit preaches: conventional commits, update `CHANGELOG.md`'s
  `Unreleased` section, semver.
- Dogfood it: use `/review` and `/security-review` on your own changes before opening a PR.

See `CONTRIBUTING.md` for the full contribution flow.
