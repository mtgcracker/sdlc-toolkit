---
name: writing-adrs
description: How and when to write an Architecture Decision Record (ADR) — a short, immutable document capturing a significant technical decision, its context, and its consequences. Use when a hard-to-reverse choice is being made (framework, datastore, API contract, boundary, protocol) or when the user asks to record or revisit a decision.
---

# Writing Architecture Decision Records (ADRs)

An ADR is a short, dated, numbered document that captures **one significant decision**: the context that
forced it, the option chosen, and the consequences accepted. ADRs are the durable memory of *why* the
system is shaped the way it is — they answer the "why on earth did we…" question months later.

## When to write one

Write an ADR when a decision is **significant and costly to reverse**:

- Choosing a language, framework, datastore, queue, or major dependency.
- Defining a public API contract, schema, or wire protocol.
- Drawing a module/service boundary or a data-ownership line.
- A security, compliance, or data-retention posture.
- Deliberately taking on a trade-off or known debt.

Do **not** write one for easily reversible or local choices (variable names, a helper's internals). If
undoing it is a quick edit, skip the ADR.

## Format

Keep it to one page. Numbered `NNNN-kebab-title.md`, conventionally under `docs/adr/`.

```markdown
# ADR 0007: Use PostgreSQL as the primary datastore

- Status: Accepted
- Date: 2026-07-22
- Deciders: <names / roles>

## Context
What forces this decision now? The problem, constraints, requirements, and the relevant facts.
State them neutrally — someone who disagrees should still recognize the situation as accurate.

## Decision
The choice, stated in one active-voice sentence: "We will use PostgreSQL for …".
Then the reasoning that made it win.

## Alternatives considered
- Option A — why it was rejected (with its genuine strengths, not a strawman).
- Option B — why it was rejected.

## Consequences
- Positive: what gets easier / safer / faster.
- Negative: what gets harder, what we are now committed to, what we will have to live with.
- Follow-ups: migrations, docs, or future decisions this creates.
```

## Rules that keep ADRs useful

- **One decision per ADR.** If you are recording two, write two.
- **Immutable once Accepted.** Do not rewrite history. To change course, write a *new* ADR that
  supersedes the old one and set the old one's status to `Superseded by ADR-NNNN`.
- **Status lifecycle:** `Proposed → Accepted → (Deprecated | Superseded)`. `Rejected` is also valid and
  worth keeping — a recorded "no" saves re-litigating it.
- **Steelman the alternatives.** The value is in showing the losing options were genuinely weighed.
- **Be honest about consequences.** An ADR with only upsides is marketing, not a record.

## Workflow

- `/adr <decision>` drafts a numbered ADR from this template, filling in context from the current work.
- Link the ADR from the relevant spec or `CLAUDE.md` so future readers find it.
- Revisit ADRs during design (`/spec`) — a new decision often supersedes an old one.
