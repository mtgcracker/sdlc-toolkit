---
description: Run a dedicated security pass over the current diff — injection, access control, secrets, SSRF, and more.
argument-hint: (optional) specific files or focus area
allowed-tools: Read, Glob, Grep, Bash(git diff:*), Bash(git status:*), Task
---

Security-review the current changes. Focus (optional): **$ARGUMENTS**

## Changes under review

- Status: !`git status --short`
- Unstaged diff: !`git diff`
- Staged diff: !`git diff --staged`

## Your task

Delegate to the `security-auditor` agent to perform a defensive security review of the diff above,
following the `secure-coding` skill. This is authorized review of the user's own code to harden it.

The auditor should:

1. Map the change's attack surface and trust boundaries.
2. Trace untrusted input to every sink (SQL, HTML, shell, filesystem, outbound request, deserializer) and
   confirm the correct defense is present at each.
3. Check the common vulnerability classes: injection, XSS, broken access control, SSRF, path traversal,
   insecure deserialization, secrets in code/logs, weak crypto, risky dependencies, and sensitive-data
   exposure.

Report each finding with **severity** (Critical/High/Medium/Low), the vulnerability class, exact location,
how it could be exploited (the tainted-data path or missing check), and a concrete remediation. Rank by
severity, and separate confirmed issues from things worth checking that couldn't be fully verified. If
nothing exploitable is found, say so and state the surface examined.
