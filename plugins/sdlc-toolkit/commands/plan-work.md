---
description: Break a spec or feature into small, ordered, independently testable implementation tasks.
argument-hint: <spec text, path to a spec, or feature to break down>
allowed-tools: Read, Glob, Grep, Task
---

Break down the following work into an implementation plan: **$ARGUMENTS**

If the argument is a path, read that spec. If it references a design just discussed, use that. If the work
is architecturally uncertain, consider delegating to `solution-architect` first via `/spec`.

Produce an ordered task list where each task:

- Is **small** — completable and reviewable on its own, ideally leaving the build green.
- Is **independently testable** — state the acceptance check for each.
- Has explicit **dependencies/order** — what must land first.
- Names the **files/modules** it touches, reusing existing utilities where they exist (search the
  codebase to confirm what's already there rather than proposing new code that duplicates it).

Structure the output as:

1. A short summary of the overall approach.
2. The ordered tasks, each with: what to do, which files, the acceptance check, and its dependencies.
3. Any risks or sequencing constraints, and the recommended first task.

Favor sequencing that surfaces the riskiest unknown early. Keep the plan proportional — a small change
might be two tasks, not ten. Offer to track these with the task tools if the user wants.
