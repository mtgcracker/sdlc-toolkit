---
name: release-and-deploy
description: How to version, release, and deploy software safely — semantic versioning, conventional commits, changelogs, CI/CD pipeline stages, deployment strategies (blue-green, canary, rolling), feature flags, rollback planning, and post-deploy observability. Use when cutting a release, setting up CI/CD, deploying, writing a changelog, or planning a rollback.
---

# Release & Deploy

Shipping should be **frequent, small, and boring.** Small changes are easier to review, safer to deploy,
and trivial to roll back. Rare, large releases concentrate risk. Automate the path to production so the
decision to ship is a judgment call, not a manual ordeal.

## Semantic versioning

`MAJOR.MINOR.PATCH`:

- **MAJOR** — incompatible/breaking change to the public contract.
- **MINOR** — backward-compatible new functionality.
- **PATCH** — backward-compatible bug fix.

Pre-`1.0.0` the API is considered unstable. Decide the bump from the *nature* of the change, not its size.
The `release-manager` agent can recommend the bump from the changes since the last tag.

## Conventional commits

A commit convention makes history readable and lets tools derive the version bump and changelog:

```
<type>(<optional scope>): <short imperative summary>

<optional body: what and why, not how>

<optional footer: BREAKING CHANGE:, refs #123>
```

Types: `feat` (→ minor), `fix` (→ patch), `docs`, `refactor`, `test`, `chore`, `perf`, `build`, `ci`.
A `BREAKING CHANGE:` footer (or `!` after the type) forces a **major** bump. Keep the summary imperative
("add", not "added"), under ~72 chars, and explain the *why* in the body.

## Changelog

Keep a human-readable `CHANGELOG.md` (the [Keep a Changelog](https://keepachangelog.com) format works
well): grouped under `Added / Changed / Fixed / Deprecated / Removed / Security`, newest release on top,
each with a date. Maintain an `Unreleased` section as you go so cutting a release is just renaming it.

## CI/CD pipeline

A typical pipeline, each stage gating the next:

1. **Lint & format** — style and static checks (`commands.lint`, `commands.format`).
2. **Type check** — where applicable (`commands.typecheck`).
3. **Test** — unit + integration (`commands.test`); fail the build on any failure.
4. **Build** — produce the artifact (`commands.build`).
5. **Security scan** — dependency and secret scanning.
6. **Deploy** — to staging automatically; to production on approval or automatically if you trust the gates.

Keep the pipeline fast (parallelize, cache) so people run it often. A red build blocks the line — fix it
before anything else merges.

## Deployment strategies

- **Rolling** — replace instances gradually. Simple; brief version mix.
- **Blue-green** — deploy the new version alongside the old, switch traffic at once, keep the old warm for
  instant rollback.
- **Canary** — route a small % of traffic to the new version, watch metrics, then ramp up.
- **Feature flags** — decouple *deploy* from *release*. Ship code dark, turn it on gradually, turn it off
  instantly if it misbehaves. The safest way to release risky changes.

## Rollback — plan it *before* you deploy

- Know the exact rollback command/step before shipping. A deploy you can't undo is a gamble.
- Prefer **backward-compatible** database migrations (expand-then-contract) so code and schema can roll
  back independently.
- Keep the previous artifact available. For blue-green, keep blue warm until green is proven.

## Post-deploy observability

- Watch the **four golden signals**: latency, traffic, errors, saturation.
- Verify the change actually works in production (smoke check the real flow), not just that the deploy
  "succeeded."
- Alert on symptoms users feel (error rate, latency), not just machine metrics.
- If something's wrong: roll back first, diagnose second. Then write the regression test and, for anything
  significant, a short blameless post-mortem.

## Release checklist

- [ ] All CI gates green on the release commit.
- [ ] Version bumped per semver; tag created.
- [ ] `CHANGELOG.md` updated (`Unreleased` → the new version + date).
- [ ] Migrations are backward-compatible and reversible.
- [ ] Rollback path confirmed.
- [ ] Docs updated for any changed behavior or interface.
- [ ] Post-deploy smoke check and monitoring in place.

Use `/release <major|minor|patch>` to drive this via the `release-manager` agent. Deploy via
`commands.deploy` in `sdlc.config.json`.
