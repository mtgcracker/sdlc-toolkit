---
name: secure-coding
description: Secure-by-default coding practices — input validation, output encoding, authentication and authorization, secret handling, dependency hygiene, safe error handling, and a review checklist covering common vulnerability classes (injection, XSS, SSRF, path traversal, insecure deserialization). Use when writing or reviewing security-sensitive code, handling untrusted input or secrets, or running a security review.
---

# Secure Coding

Security is a property of the whole system, designed in — not a feature bolted on. The mindset:
**never trust input, grant the least privilege necessary, and fail safely.** This skill covers defensive
practices for building and reviewing software. (For authorized offensive/testing work, follow the
project's rules of engagement.)

## Core principles

- **Never trust input.** Anything from a user, network, file, environment variable, or another service is
  untrusted until validated.
- **Least privilege.** Every component, credential, and token gets the minimum access it needs, for the
  minimum time.
- **Defense in depth.** Assume any single control can fail; layer them.
- **Fail safely.** On error, deny by default. Don't leak internals in messages returned to users.
- **Keep it simple.** Complexity hides vulnerabilities. Prefer well-reviewed libraries over hand-rolled
  crypto or parsers.

## Input validation & output encoding

- **Validate at the boundary**, against an allowlist of what's acceptable (type, length, range, format).
  Reject rather than sanitize when you can.
- **Encode/escape for the destination**, not the source. The same string is safe in one sink and
  dangerous in another:
  - **SQL** → parameterized queries / prepared statements. Never build SQL by string concatenation.
  - **HTML** → context-aware output encoding; a templating engine with auto-escaping.
  - **Shell** → avoid shelling out; if unavoidable, pass args as an array, never interpolate into a
    command string.
  - **Filesystem paths** → resolve and confirm the result stays within an allowed base directory
    (prevent `../` traversal).
  - **URLs for server-side requests** → allowlist hosts/schemes to prevent SSRF; block internal ranges.
- **Deserialization** → never deserialize untrusted data into arbitrary types. Use safe formats (JSON)
  and explicit schemas.

## Authentication & authorization

- Authenticate before authorizing; **check authorization on every privileged operation**, server-side —
  not just by hiding the UI.
- Enforce access control at the object level (can *this* user act on *this* record?), not just the route.
- Use vetted session/token mechanisms; set secure cookie flags; expire and rotate.
- Store passwords with a strong adaptive hash (bcrypt/scrypt/Argon2), never plaintext or fast hashes.

## Secrets management

- **No secrets in source code, config committed to git, logs, or error messages.** This toolkit's
  `secret-scan` hook warns on obvious ones, but it is a backstop, not a guarantee.
- Load secrets from environment or a secrets manager at runtime. Keep them out of the repo via
  `.gitignore` and pre-commit scanning.
- Rotate on exposure. Treat any secret that touched a log or a screenshot as compromised.

## Dependency hygiene

- Add dependencies deliberately: is it necessary, maintained, reputable, and reasonably small?
- **Pin versions** and commit a lockfile. Update regularly and watch security advisories.
- Run a dependency vulnerability scan in CI. Remove unused dependencies — they are attack surface.

## Error handling & logging

- Fail closed: on an unexpected error, deny the action.
- Return **generic** error messages to users; keep stack traces and internals server-side.
- Log security-relevant events (authn failures, authz denials, input rejections) with enough context to
  investigate — but **never log secrets, tokens, full card/PII data**.

## Review checklist (common vulnerability classes)

- [ ] Injection (SQL/NoSQL/command/LDAP) — parameterized, no string-built queries or commands.
- [ ] XSS — output encoded for the HTML/JS/attribute context.
- [ ] Broken access control — authz enforced server-side on every privileged path and object.
- [ ] SSRF — outbound request targets validated against an allowlist.
- [ ] Path traversal — file paths confined to an allowed base.
- [ ] Insecure deserialization — no untrusted data into arbitrary object graphs.
- [ ] Secrets — none in code, config, logs, or the diff.
- [ ] Crypto — vetted libraries, no home-rolled algorithms, strong password hashing.
- [ ] Dependencies — pinned, scanned, necessary.
- [ ] Sensitive data — encrypted in transit and at rest; minimized in logs.

Use `/security-review` to run this over the current diff via the `security-auditor` agent.
