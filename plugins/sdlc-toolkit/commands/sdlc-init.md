---
description: Detect this project's stack and scaffold sdlc.config.json (build/test/lint/format/deploy commands), then offer to seed a project CLAUDE.md.
argument-hint: (no arguments)
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(ls:*), Bash(cat:*)
---

Set up the SDLC toolkit for this project.

## Detected project signals

- Files in root: !`ls -a`
- Manifest (if any): !`cat package.json pyproject.toml go.mod Cargo.toml pom.xml build.gradle composer.json Gemfile 2>/dev/null | head -100`

## Your task

1. From the signals above, identify the language/framework and the conventional commands for this
   ecosystem (install, build, test, lint, format, typecheck, start, deploy). Infer from the manifest's
   scripts/tasks where possible; leave a field as `""` if there is genuinely no such command.
2. Write `sdlc.config.json` at the project root using this shape (fill in what you detected):

   ```json
   {
     "commands": {
       "install": "", "build": "", "test": "", "lint": "",
       "format": "", "typecheck": "", "start": "", "deploy": ""
     },
     "conventions": {
       "commitStyle": "conventional",
       "branchPrefixes": ["feat", "fix", "chore", "docs", "refactor", "test"]
     }
   }
   ```

   If `sdlc.config.json` already exists, read it and only fill gaps — do not overwrite what's there.
3. Briefly show the user what you detected and ask them to confirm or correct any command you were unsure
   about (especially `deploy`, which is rarely inferable).
4. Offer to create a starter `CLAUDE.md` at the project root if none exists, summarizing the project's
   commands and pointing at the SDLC workflow. Only create it if the user agrees.

Keep it fast and non-destructive. This config is what makes the rest of the toolkit's stack-agnostic
commands and hooks concrete for this project.
