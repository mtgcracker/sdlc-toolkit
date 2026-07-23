---
name: testing-strategy
description: How to test software well — the test pyramid, what to test at each level, test-driven development, writing good assertions, covering edge and error cases, and handling flaky tests. Use when writing or reviewing tests, deciding what to test, setting up a test suite, or when the user mentions coverage, TDD, or flaky tests.
---

# Testing Strategy

Tests exist to let you change code with confidence. A good suite catches regressions, documents intended
behavior, and runs fast enough that people actually run it. Optimize for **confidence per second**, not
raw coverage percentage.

## The test pyramid

Most tests should be cheap and fast; few should be broad and slow.

```
        ╱╲        End-to-end  — few. Full system through real entry points. Slow, high-value, brittle.
       ╱──╲       Integration — some. Multiple units + real boundaries (db, http). Catch wiring bugs.
      ╱────╲      Unit        — many. One unit in isolation. Fast, precise, run constantly.
     ╱──────╲
```

If the pyramid inverts (mostly slow end-to-end tests), the suite becomes slow and flaky and people stop
trusting it. Push logic down into unit-testable pieces.

## What to test

For each behavior, cover:

- **Happy path** — the expected input produces the expected output.
- **Boundaries** — empty, one, many; zero, negative, max; first/last; just-inside/just-outside limits.
- **Error paths** — invalid input, missing dependency, timeout, permission denied. Assert the *specific*
  failure, not just "it throws."
- **Invariants** — properties that must always hold (idempotency, ordering, conservation).

You do not need a test for every line. You need a test for every behavior a caller depends on and every
bug you have ever fixed.

## Test-driven development (red-green-refactor)

Best for logic with clear inputs and outputs. The `/tdd` command runs this loop:

1. **Red** — write the smallest failing test that expresses the next bit of desired behavior. Run it;
   confirm it fails *for the right reason*.
2. **Green** — write the minimum code to make it pass. Resist gold-plating.
3. **Refactor** — clean up code *and* tests while green. Re-run to stay green.

TDD is a design tool as much as a verification tool: hard-to-test code is usually badly-factored code.

## Writing good tests

- **One reason to fail per test.** A test name should read as a spec: `rejects_withdrawal_over_balance`.
- **Arrange–Act–Assert**, visibly separated.
- **Assert on behavior, not implementation.** Test what the unit *does*, not how — so refactors don't
  break tests.
- **Deterministic.** No real clock, network, randomness, or ordering assumptions unless that *is* the
  thing under test. Inject those dependencies.
- **Independent.** Any test can run alone and in any order. No shared mutable state between tests.
- **Fast.** Slow unit tests are a smell — usually a hidden real dependency.

## Flaky tests

A test that passes and fails without code changes is worse than no test — it trains people to ignore red.

- Treat flakiness as a **bug in the test**, not noise to retry away.
- Common causes: real time/timeouts, ordering/async races, shared state, network, unseeded randomness.
- Fix the root cause: fake the clock, await the actual condition (not a sleep), isolate state, seed RNG.
- If you cannot fix it now, **quarantine and track it** — never leave it silently retrying in CI.

## Coverage

Coverage shows what is *un*tested, which is useful; a high number does not prove tests are *good*
(you can execute a line without asserting anything about it). Chase uncovered critical paths, not a
percentage target. Aim high on core logic; do not chase 100% on glue code.

## Configuration

Run tests via `commands.test` in `sdlc.config.json`. The `test-strategist` agent can produce a test plan
or a coverage-gap analysis for a given change.
