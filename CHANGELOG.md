# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-07-22

### Added
- Initial release of the SDLC Toolkit for Claude Code.
- **6 agents:** `solution-architect`, `test-strategist`, `code-reviewer`, `security-auditor`,
  `release-manager`, `debugger`.
- **8 slash commands:** `/sdlc-init`, `/spec`, `/adr`, `/plan-work`, `/tdd`, `/review`,
  `/security-review`, `/release`.
- **6 skills:** `sdlc-workflow`, `writing-adrs`, `testing-strategy`, `code-review-checklist`,
  `secure-coding`, `release-and-deploy`.
- **3 advisory hooks:** `session-brief` (SessionStart), `secret-scan` and `format-on-write`
  (PostToolUse) — Node standard-library only, fail-open, non-blocking.
- Stack-agnostic `sdlc.config.json` convention with `sdlc.config.example.json`.
- Two distribution paths: an installable plugin and a copy-able `.claude/` template, kept in sync by
  `scripts/sync-template.mjs`.
- Documentation: `README.md`, `docs/sdlc-methodology.md`, `CONTRIBUTING.md`, and a shippable
  `template/CLAUDE.md` engineering guide.

[Unreleased]: https://github.com/michael-graham/sdlc-toolkit/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/michael-graham/sdlc-toolkit/releases/tag/v0.1.0
