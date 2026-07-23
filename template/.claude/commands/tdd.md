---
description: Implement a feature test-first, running a red-green-refactor loop against the project's test command.
argument-hint: <feature or behavior to build>
allowed-tools: Read, Glob, Grep, Edit, Write, Bash
---

Implement this behavior test-first: **$ARGUMENTS**

Follow the `testing-strategy` skill and run the red-green-refactor loop. Use the project's test command
from `sdlc.config.json` (`commands.test`); if that file or field is missing, ask the user for the test
command (or run `/sdlc-init` first).

For each increment of behavior:

1. **Red** — write the smallest test that expresses the next bit of desired behavior. Run the test
   command and confirm it fails *for the right reason* (the assertion, not a syntax/setup error).
2. **Green** — write the minimum production code to make it pass. Do not gold-plate. Run the tests; get
   to green.
3. **Refactor** — clean up both production and test code while green (remove duplication, improve names),
   re-running tests to stay green.

Repeat until the feature is complete, covering the happy path, boundaries, and error paths. Keep each
test focused (one reason to fail), deterministic, and asserting on behavior rather than implementation.

Before finishing, run the full test suite once more and report the result honestly. If anything is red or
you had to stub something out, say so — do not claim done on a failing suite. Match existing test
conventions and file locations in this project.
