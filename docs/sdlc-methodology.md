# The SDLC Methodology behind this toolkit

This toolkit encodes a lightweight, stack-agnostic software development lifecycle. The goal is not
heavyweight process — it is to make the *right* engineering practice convenient at each moment. This
document explains the methodology and how each component maps to it.

## The lifecycle

```mermaid
flowchart LR
    D[Design & Planning] --> I[Implement & Test]
    I --> R[Review & Security]
    R --> P[Deploy]
    P --> M[Maintain]
    M -- "bugs · metrics · new needs" --> D

    D -.-> D1["/spec · /adr · /plan-work<br/>solution-architect"]
    I -.-> I1["/tdd<br/>test-strategist"]
    R -.-> R1["/review · /security-review<br/>code-reviewer · security-auditor"]
    P -.-> P1["/release<br/>release-manager"]
    M -.-> M1["debugger<br/>regression tests"]
```

Match effort to risk: a one-line fix does not need a design doc; a new subsystem does. Scale the ceremony
to the size and reversibility of the change.

## Phase by phase

### 1. Design & planning
Understand the problem, users, goals, non-goals, and the riskiest unknowns before writing code. Weigh a
couple of alternatives honestly and pick one. Record significant, hard-to-reverse decisions as ADRs.
**Components:** `/spec`, `/adr`, `/plan-work`, the `solution-architect` agent, and the `sdlc-workflow` and
`writing-adrs` skills.

### 2. Implement & test
Work in small, reversible increments that keep the build green. Prefer test-driven development for logic
with clear inputs and outputs. Write tests with the code; make failures loud.
**Components:** `/tdd`, the `test-strategist` agent, and the `testing-strategy` skill.

### 3. Review & security
Every change gets a review for correctness, design, tests, and readability; sensitive changes get a
dedicated security pass. Keep changes small and focused so review stays effective.
**Components:** `/review`, `/security-review`, the `code-reviewer` and `security-auditor` agents, and the
`code-review-checklist` and `secure-coding` skills.

### 4. Deploy
Ship frequently, in small increments, behind flags when risky. Version with semver, keep a changelog, and
know the rollback path *before* deploying.
**Components:** `/release`, the `release-manager` agent, and the `release-and-deploy` skill.

### 5. Maintain
Reproduce before fixing. Find the root cause, not the nearest symptom. Every bug fixed becomes a
regression test. Feed what you learn back into the next design.
**Components:** the `debugger` agent, and the `testing-strategy` skill for regression coverage.

## The stack-agnostic seam

Best practices are universal; commands are not. This toolkit keeps guidance neutral and pushes every
concrete command into a single per-project file, `sdlc.config.json`:

```json
{ "commands": { "install": "", "build": "", "test": "", "lint": "",
                "format": "", "typecheck": "", "start": "", "deploy": "" } }
```

`/sdlc-init` detects your stack and fills this in. Commands and hooks read it and skip any empty field, so
the same toolkit works for a Node service, a Python library, a Go binary, or a Rust crate without change.

## Advisory, not enforcing

The three hooks (`session-brief`, `secret-scan`, `format-on-write`) are deliberately **advisory** and
**fail-open**: they nudge and assist but never block your work, and they do nothing if Node or the config
is absent. This keeps the toolkit portable across machines and CI. Teams that want hard gates can promote
these to blocking hooks or enforce them in CI — but the default is guidance, not gatekeeping.
