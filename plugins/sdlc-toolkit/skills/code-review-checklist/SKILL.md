---
name: code-review-checklist
description: A comprehensive reference for reviewing a code change — what to look for across correctness, design, readability, tests, security, performance, and operability, plus how to give useful review feedback. Use when reviewing a diff or pull request, preparing your own change for review, or when the user asks what to check before merging.
---

# Code Review Checklist

Review protects the codebase and spreads knowledge. The reviewer's job is not to prove they are clever —
it is to help the change be correct, clear, and safe to merge. Review the **diff**, but read enough of the
surrounding code to judge whether the change fits.

## Order of priority

Review in this order; a bug matters more than a style nit.

1. **Correctness** — does it do the right thing?
2. **Design** — is it the right shape, in the right place?
3. **Security** — does it open a hole? (see the `secure-coding` skill / `/security-review`)
4. **Tests** — is the new behavior actually verified?
5. **Readability & maintainability** — will the next person understand it?
6. **Performance & operability** — will it hold up in production?

## Correctness

- Does it satisfy the stated acceptance criteria, including edge and error cases?
- Off-by-one, boundary, null/empty, and overflow handling.
- Concurrency: shared mutable state, races, deadlocks, non-atomic read-modify-write.
- Error handling: are failures surfaced, or **silently swallowed**? An empty `catch`, an ignored return
  value, or a fallback that hides a real error is a defect — flag it.
- Are all code paths reachable and intended? Any dead or unreachable branches?

## Design

- Does it follow existing patterns and conventions in this codebase?
- Is logic at the right layer, with clear boundaries and single responsibility?
- Is anything duplicated that should be reused — or over-abstracted before it needs to be?
- Are public interfaces minimal and hard to misuse? Do types make illegal states unrepresentable?
- Is the change appropriately scoped, or does it smuggle in unrelated edits?

## Tests

- Is there a test for the new behavior, the boundaries, and the error paths?
- For a bug fix, is there a regression test that fails without the fix?
- Do the tests assert on behavior (so they survive refactors) and actually run?

## Readability & maintainability

- Clear, honest names; no misleading ones.
- Comments explain **why**, not what the code already says. No commented-out code.
- Reasonable function size and nesting; early returns over deep pyramids.
- No leftover debug logging, TODOs without context, or dead code.

## Security & data

- Untrusted input validated at the boundary; output encoded for its sink (SQL, HTML, shell, path).
- No secrets, keys, or tokens in the diff. No sensitive data in logs.
- Authn/authz checks on every privileged path.
- Dependencies added are necessary, reputable, and pinned.

## Performance & operability

- Obvious hot-path costs: N+1 queries, unbounded loops/allocations, needless work in a tight loop.
- Resource cleanup: connections, files, handles, timeouts on external calls.
- Observability: are failures logged with enough context to debug at 3am? Metrics for new critical paths?
- Backward compatibility: migrations, API/schema changes, feature flags, rollback safety.

## Giving good feedback

- **Be specific and kind.** Comment on the code, not the person.
- **Distinguish severity.** Mark blockers vs. suggestions vs. nits (e.g. prefix "nit:" / "blocking:").
- **Explain the why**, and prefer a concrete suggestion over a vague objection.
- **Ask, don't assume** — "what happens if this is null?" invites a fix without accusation.
- **Approve when it's good enough**, not perfect. Don't hold a change hostage to unrelated ideals.

Use `/review` to run this checklist over the current working diff via the `code-reviewer` agent.
