# Contributing to SDLC Toolkit

Thanks for helping improve this toolkit. It aims to encode broadly-accepted software-engineering practice
in a stack-agnostic way — contributions should keep it neutral, portable, and advisory.

## Ground rules

- **The plugin is the source of truth.** Edit components under `plugins/sdlc-toolkit/`. Never hand-edit
  `template/.claude/` — it's generated.
- **Stay stack-agnostic.** No hard-coded language/framework commands in components; they belong in a
  consuming project's `sdlc.config.json`.
- **Hooks stay advisory & fail-open.** They must never block the user and must no-op on any error or
  missing config. Node standard library only — no dependencies.
- **Regenerate the template** after any plugin change: `node scripts/sync-template.mjs`.

## Development flow

1. Fork and branch (`feat/…`, `fix/…`, `docs/…`).
2. Make your change under `plugins/sdlc-toolkit/` (or `docs/`, `scripts/`, meta files).
3. Run `node scripts/sync-template.mjs` and confirm `git status` is clean afterward (no template drift).
4. Validate that JSON files parse and component frontmatter is intact (see below).
5. Update `CHANGELOG.md` under `Unreleased`.
6. Use conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
7. Open a PR describing the *why*. Dogfood `/review` on your own diff first.

## Validating your change

- Every `.json` parses: `marketplace.json`, `plugin.json`, `hooks.json`, `sdlc.config.example.json`, and
  the generated `template/.claude/settings.json`.
- Each `agents/*.md` has `name` + `description`; each `commands/*.md` has `description`; each
  `skills/*/SKILL.md` has `name` + `description`.
- Load it locally: from the repo root, `/plugin marketplace add ./` then install and enable
  `sdlc-toolkit`, and confirm the agents, commands, and skills appear.
- Exercise any hook you touched and confirm it does not block and fails open when Node or
  `sdlc.config.json` is missing.

## Adding a component

- **Agent** → `plugins/sdlc-toolkit/agents/<name>.md`, `model: inherit`, a minimal `tools` allowlist, and
  a focused system prompt.
- **Command** → `plugins/sdlc-toolkit/commands/<name>.md`; scope `allowed-tools` tightly; use
  `` !`cmd` `` injection and `$ARGUMENTS` as needed.
- **Skill** → `plugins/sdlc-toolkit/skills/<name>/SKILL.md` with a precise `description` (that's the
  trigger text Claude matches against).

Then update the catalog in `README.md`, sync the template, and note it in `CHANGELOG.md`.

## Code of conduct

Be respectful and constructive. Review the code, not the person. See the `code-review-checklist` skill for
the tone we aim for.
