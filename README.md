# SDLC Toolkit for Claude Code

A **stack-agnostic** set of Claude Code configuration files that guide you — or any professional
developer — through the full software development lifecycle: **design → implement → review →
deploy → maintain**, following established software-engineering best practices.

It ships two ways so you can pick whichever fits your workflow:

1. **As an installable plugin** — the cleanest install/update path.
2. **As a copy-able `.claude/` template** — fork it, copy a folder, done. No install step.

Both deliver the same 6 agents, 8 commands, 6 skills, and 3 advisory hooks.

---

## Why this exists

Best practices are easy to forget mid-task. This toolkit encodes them as Claude Code components so the
right guidance shows up at the right moment — an architecture reviewer when you design, a test strategy
when you implement, a security pass before you ship, a release checklist when you deploy. It stays
**language- and framework-neutral**: your project's concrete `build`/`test`/`lint`/`deploy` commands live
in a small [`sdlc.config.json`](#project-config-sdlcconfigjson) that the commands and hooks read.

---

## Install

### Option A — as a plugin (recommended)

```
/plugin marketplace add michael-graham/sdlc-toolkit
/plugin install sdlc-toolkit@sdlc-toolkit
```

(Or point at a local clone: `/plugin marketplace add ./` from the repo root.)

Then, in any project, run `/sdlc-init` to detect your stack and scaffold `sdlc.config.json`.

### Option B — as a template (fork & copy)

Copy the two deliverables into the root of your project:

```
cp -r template/.claude   your-project/.claude
cp    template/CLAUDE.md  your-project/CLAUDE.md
cp    template/sdlc.config.example.json  your-project/sdlc.config.json
```

Everything works via relative paths — no plugin needed. Run `/sdlc-init` to fill in `sdlc.config.json`.

---

## What's inside

### Slash commands — one per SDLC touchpoint

| Command | Phase | What it does |
| --- | --- | --- |
| `/sdlc-init` | Setup | Detects your stack, scaffolds `sdlc.config.json`, offers to seed a project `CLAUDE.md`. |
| `/spec <idea>` | Design | Produces a technical design doc (delegates to `solution-architect`). |
| `/adr <decision>` | Design | Writes an Architecture Decision Record. |
| `/plan-work <spec>` | Design | Breaks a spec into ordered, independently testable tasks. |
| `/tdd <feature>` | Implement | Runs a red-green-refactor loop using your configured `test` command. |
| `/review` | Review | Reviews the working diff for correctness, quality, and conventions. |
| `/security-review` | Review | Security pass on the diff (secrets, injection, authz, dependencies). |
| `/release <level>` | Deploy | Bumps version, updates `CHANGELOG.md`, runs the release checklist. |

### Agents — specialist subagents

| Agent | Focus |
| --- | --- |
| `solution-architect` | Requirements → architecture, trade-off analysis, drafts specs and ADRs. |
| `test-strategist` | Test plans, coverage-gap analysis, TDD guidance. |
| `code-reviewer` | Correctness, quality, and convention review of a diff. |
| `security-auditor` | Threat modeling, secret/dependency/OWASP-style review. |
| `release-manager` | Semver decisions, changelog, release checklist, rollback plan. |
| `debugger` | Root-cause analysis and maintenance runbooks. |

### Skills — best-practice reference, auto-loaded when relevant

`sdlc-workflow` · `writing-adrs` · `testing-strategy` · `code-review-checklist` ·
`secure-coding` · `release-and-deploy`

### Hooks — lightweight and **advisory** (never block your work)

| Hook | Trigger | Behavior |
| --- | --- | --- |
| `session-brief` | Session start | Prints a one-line reminder of the SDLC workflow and Definition of Done. |
| `secret-scan` | After `Edit`/`Write` | Warns if an edited file looks like it contains a secret. |
| `format-on-write` | After `Edit`/`Write` | Runs your configured `format` command on the changed file (no-op if unset). |

Handlers are **Node.js, standard-library only** — cross-platform (Windows/macOS/Linux) and dependency-free.
They **fail open**: if Node or `sdlc.config.json` is missing, they do nothing rather than block you.

---

## Project config (`sdlc.config.json`)

The single place where this neutral toolkit meets your concrete stack. `/sdlc-init` generates it; you can
also copy [`sdlc.config.example.json`](./sdlc.config.example.json) by hand.

```json
{
  "commands": {
    "install": "npm ci",
    "build": "npm run build",
    "test": "npm test",
    "lint": "npm run lint",
    "format": "npm run format",
    "typecheck": "npm run typecheck",
    "start": "npm start",
    "deploy": ""
  },
  "conventions": {
    "commitStyle": "conventional",
    "branchPrefixes": ["feat", "fix", "chore", "docs", "refactor", "test"]
  }
}
```

Any empty field is simply skipped — nothing assumes a particular ecosystem.

---

## Repository layout

```
.
├── .claude-plugin/marketplace.json      # marketplace manifest (for /plugin marketplace add)
├── plugins/sdlc-toolkit/                # the plugin — source of truth
│   ├── .claude-plugin/plugin.json
│   ├── agents/                          # 6 specialist subagents
│   ├── commands/                        # 8 SDLC slash commands
│   ├── skills/                          # 6 best-practice skills
│   └── hooks/                           # hooks.json + Node handlers
├── template/                            # fork-and-copy starter (mirrors the plugin)
│   ├── .claude/                         # settings.json + agents/commands/skills/hooks
│   ├── CLAUDE.md                        # the deliverable SDLC guidance
│   └── sdlc.config.example.json
├── scripts/sync-template.mjs            # regenerates template/ from the plugin (maintainers)
├── docs/sdlc-methodology.md             # the methodology + lifecycle diagram
├── CLAUDE.md                            # contributor guidance for THIS repo
├── CONTRIBUTING.md · CHANGELOG.md · LICENSE
```

The plugin is the single source of truth; `template/` is generated from it by `scripts/sync-template.mjs`
so the two never drift.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: edit components under `plugins/sdlc-toolkit/`, run
`node scripts/sync-template.mjs` to regenerate the template, and open a PR.

## License

[MIT](./LICENSE)
