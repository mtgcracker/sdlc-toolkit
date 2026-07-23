---
name: sdlc-workflow
description: The end-to-end software development lifecycle playbook — how to move a change from idea through design, implementation, testing, review, deployment, and maintenance, and which command or agent to reach for at each step. Use when starting new work, when unsure what to do next, or when the user asks about process, workflow, or "how should I approach this".
---

# SDLC Workflow

A lightweight, stack-agnostic lifecycle for taking any change from idea to production and keeping it
healthy afterward. It is deliberately not heavyweight process — the goal is that the *right* engineering
practice is convenient at each moment.

## The loop

```
   ┌─────────┐   ┌───────────┐   ┌──────────┐   ┌────────┐   ┌────────────┐
   │ Design  │──▶│ Implement │──▶│  Review  │──▶│ Deploy │──▶│  Maintain  │
   └─────────┘   └───────────┘   └──────────┘   └────────┘   └─────┬──────┘
        ▲                                                          │
        └──────────────────────────────────────────────────────────┘
                         (feedback: bugs, metrics, new needs)
```

Match effort to risk. A one-line fix does not need a design doc; a new subsystem does. Scale the ceremony
to the size and reversibility of the change.

## Phase 1 — Design & planning

Before writing code, be able to state: the problem, who has it, what "done" looks like, and the one or two
riskiest unknowns.

- **`/spec <idea>`** → a technical design doc (problem, goals/non-goals, approach, alternatives, risks).
- **`/adr <decision>`** → record a significant, hard-to-reverse decision. See the `writing-adrs` skill.
- **`/plan-work <spec>`** → break the spec into small, ordered, independently testable tasks.
- Agent: **`solution-architect`** for architecture and trade-off analysis.

Skip to implementation for small, obvious, reversible changes — but still know your acceptance criteria.

## Phase 2 — Implement & test

- Work in **small, reversible increments**; each should leave the build green.
- Prefer **test-driven development** for logic with clear inputs/outputs: **`/tdd <feature>`** runs the
  red-green-refactor loop against your configured `test` command. See the `testing-strategy` skill.
- Write tests *with* the code, not "later." Cover the happy path, boundaries, and the error paths.
- Make failures **loud** — never swallow an error to make a symptom disappear.
- Follow the project's existing patterns and the coding standards in `CLAUDE.md`.
- Agent: **`test-strategist`** for test plans and coverage-gap analysis.

## Phase 3 — Review & security

- **`/review`** — review the working diff for correctness, quality, and convention adherence
  (see `code-review-checklist`). Agent: **`code-reviewer`**.
- **`/security-review`** — a dedicated security pass: secrets, input validation, authz, injection,
  dependencies (see `secure-coding`). Agent: **`security-auditor`**.
- Keep pull requests small and focused; write commit messages that explain *why* (see the
  `writing-adrs` and `release-and-deploy` skills for conventional-commit guidance).

## Phase 4 — Deploy

- **`/release <major|minor|patch>`** — decide the version bump, update `CHANGELOG.md`, and run the
  release checklist. Agent: **`release-manager`**. See the `release-and-deploy` skill.
- Ship behind flags when a change is risky; prefer many small deploys over rare large ones.
- Always know the **rollback** path before you deploy.

## Phase 5 — Maintain

- Reproduce first, then fix. Agent: **`debugger`** for structured root-cause analysis and runbooks.
- Add a regression test for every bug fixed — the bug proves a test was missing.
- Keep dependencies current and watch for security advisories.
- Feed what you learn back into the design of the next change.

## Definition of Done

A change is done when **all** of these hold:

- [ ] It does what the acceptance criteria say, including error and edge cases.
- [ ] Tests cover the new behavior and the whole suite passes.
- [ ] Lint/format/type checks pass (see `sdlc.config.json`).
- [ ] It was reviewed (`/review`) and, if it touches sensitive surface, security-reviewed.
- [ ] Docs/README/CHANGELOG are updated if behavior or interfaces changed.
- [ ] No secrets, debug artifacts, or commented-out code left behind.
- [ ] The rollback path is understood.

## Configuration

Concrete commands live in `sdlc.config.json` (`commands.build/test/lint/format/typecheck/start/deploy`).
Run `/sdlc-init` to generate it. Every field is optional and skipped when empty, so this workflow stays
neutral across languages and frameworks.
