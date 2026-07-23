---
description: Review the current working diff for correctness, design, tests, readability, and conventions.
argument-hint: (optional) specific files or focus area
allowed-tools: Read, Glob, Grep, Bash(git diff:*), Bash(git status:*), Task
---

Review the current changes. Focus (optional): **$ARGUMENTS**

## Changes under review

- Status: !`git status --short`
- Unstaged diff: !`git diff`
- Staged diff: !`git diff --staged`

## Your task

Delegate to the `code-reviewer` agent to review the diff above (or the files named in the focus argument),
following the `code-review-checklist` skill. Review in priority order — correctness → design → security →
tests → readability → performance/operability — and verify each suspected bug by constructing the input or
state that triggers it before reporting it.

Report findings grouped by severity, most serious first:

- **Blocking** — bugs, security holes, missing critical tests. File and line, why it matters, concrete fix.
- **Suggestion** — worth improving, not merge-blocking.
- **Nit** — minor/style, explicitly optional.

Call out what's genuinely good, too. If the change is solid, say so and approve rather than inventing
issues. If the diff is empty, tell the user there's nothing staged or modified to review.
