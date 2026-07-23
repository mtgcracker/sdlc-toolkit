# Engineering Guide

> Drop this file at your project root. It sets the engineering standards and workflow for this codebase.
> Replace the bracketed placeholders with your project's specifics; keep the principles. The SDLC Toolkit
> commands, agents, and skills referenced below are available once you install the plugin **or** copy the
> `.claude/` folder that ships alongside this file.

## About this project

- **What it is:** [one-line description of the project]
- **Stack:** [languages, frameworks, runtime]
- **Key entry points:** [main app / service / CLI entry files]
- **Project commands** live in `sdlc.config.json` (run `/sdlc-init` to generate it): `install`, `build`,
  `test`, `lint`, `format`, `typecheck`, `start`, `deploy`. Prefer these over hard-coding commands here.

## Engineering principles

1. **Small, reversible changes.** Ship in increments that keep the build green. Small changes are easier
   to review, safer to deploy, trivial to roll back.
2. **Tests with the code, not later.** New behavior ships with tests for the happy path, boundaries, and
   error paths. Every bug fixed gets a regression test.
3. **Make failures loud.** Never swallow an error to hide a symptom. No empty catches, no ignored return
   values, no fallback that masks a real failure.
4. **Secure by default.** Never trust input; least privilege; fail safely. No secrets in code, config, or
   logs. See the `secure-coding` skill.
5. **Follow existing patterns.** Match the conventions already in this codebase. Reuse before you rebuild.
   New code should read like the code around it.
6. **Match effort to risk.** A one-line fix needs no design doc; a new subsystem does. Scale ceremony to
   the size and reversibility of the change.
7. **Say what's true.** If tests fail, say so. If a step was skipped, say so. Report outcomes honestly.

## Workflow

Design → Implement → Review → Deploy → Maintain. Reach for the matching tool at each step:

| Step | Do this |
| --- | --- |
| **Design** | `/spec <idea>` for a design doc · `/adr <decision>` to record a big choice · `/plan-work` to break it into tasks |
| **Implement** | `/tdd <feature>` for test-first work · follow the coding standards below |
| **Review** | `/review` for a code review · `/security-review` for a security pass |
| **Deploy** | `/release <major\|minor\|patch>` to version, changelog, and run the release checklist |
| **Maintain** | Reproduce → root-cause (`debugger` agent) → fix minimally → add a regression test |

The `sdlc-workflow` skill has the full playbook.

## Coding standards

- **Names** are honest and specific; a name should not lie about what the thing does.
- **Functions** do one thing; prefer early returns over deep nesting.
- **Comments** explain *why*, not *what* the code already says. No commented-out code.
- **Errors** are handled explicitly and surfaced with enough context to debug. External calls have
  timeouts; resources are always cleaned up.
- **Types** make illegal states unrepresentable where the language allows.
- **Dependencies** are added deliberately — necessary, maintained, pinned.
- [Add any project-specific conventions: formatting rules, module layout, naming schemes, etc.]

## Definition of Done

A change is done when **all** hold:

- [ ] Meets the acceptance criteria, including error and edge cases.
- [ ] Tests cover the new behavior and the full suite passes.
- [ ] Lint, format, and type checks pass (`sdlc.config.json`).
- [ ] Reviewed (`/review`), and security-reviewed if it touches sensitive surface.
- [ ] Docs / README / CHANGELOG updated if behavior or interfaces changed.
- [ ] No secrets, debug output, or commented-out code left behind.
- [ ] The rollback path is understood.
