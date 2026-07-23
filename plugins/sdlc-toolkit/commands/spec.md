---
description: Produce a technical design doc / spec for a feature or change, grounded in the existing codebase.
argument-hint: <feature or problem to design>
allowed-tools: Read, Glob, Grep, Write, Task, WebFetch, WebSearch
---

Design a technical solution for: **$ARGUMENTS**

Delegate to the `solution-architect` agent, giving it this request and full access to explore the
codebase. It should study existing patterns before proposing anything, weigh 2–3 alternatives with honest
trade-offs, and recommend one.

The resulting spec must include:

- **Problem & context** — what, why, goals and explicit non-goals.
- **Proposed approach** — components, data flow, interfaces, and the concrete files/modules to create or
  change.
- **Alternatives considered** — with trade-offs and why they lost.
- **Risks & mitigations** — the one or two hardest unknowns and how the design handles them.
- **Build sequence** — small, ordered, independently testable steps.
- **Open questions** — decisions needed before implementation.

If a significant, hard-to-reverse decision falls out of this (framework, datastore, contract, boundary),
recommend recording it with `/adr`.

After presenting the design, ask the user whether to save it (e.g. under `docs/specs/`) and whether to
proceed to `/plan-work` to break it into tasks. Keep the spec proportional to the change — don't
over-produce for a small one.
