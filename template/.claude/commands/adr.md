---
description: Write an Architecture Decision Record capturing a significant, hard-to-reverse technical decision.
argument-hint: <the decision to record>
allowed-tools: Read, Glob, Grep, Write, Bash(ls:*)
---

Record an Architecture Decision Record for: **$ARGUMENTS**

Follow the `writing-adrs` skill. Steps:

1. Determine the next ADR number by checking the existing `docs/adr/` directory (create it if absent);
   number files `NNNN-kebab-title.md`.
2. Gather the real context from the current work and codebase — the forces that make this decision
   necessary now.
3. Write the ADR using this structure, keeping it to about one page:

   - **Title:** `ADR NNNN: <decision>`
   - **Status:** `Proposed` (unless the user says it's already accepted)
   - **Date** and **Deciders**
   - **Context** — the problem, constraints, and relevant facts, stated neutrally.
   - **Decision** — the choice in one active-voice sentence, then the reasoning.
   - **Alternatives considered** — each with its genuine strengths and why it lost (no strawmen).
   - **Consequences** — positive, negative, and follow-ups. Be honest about the downsides.

4. If this decision supersedes an existing ADR, set the old one's status to `Superseded by ADR-NNNN`
   rather than editing its content — ADRs are immutable once accepted.

Save the file, show the user the path, and link it from the relevant spec or `CLAUDE.md` if appropriate.
Confirm the decision genuinely warrants an ADR (significant and costly to reverse) before writing one — if
it's easily reversible, say so and skip it.
