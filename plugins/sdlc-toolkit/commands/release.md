---
description: Prepare a release — decide the version bump, update the changelog, and run the release checklist.
argument-hint: (optional) major | minor | patch
allowed-tools: Read, Glob, Grep, Edit, Bash(git log:*), Bash(git tag:*), Bash(git status:*), Task
---

Prepare a release. Requested level (optional): **$ARGUMENTS**

## Release context

- Existing tags: !`git tag --sort=-v:refname`
- Commits since last tag: !`git log $(git describe --tags --abbrev=0 2>/dev/null)..HEAD --oneline 2>/dev/null || git log --oneline`
- Working tree: !`git status --short`

## Your task

Delegate to the `release-manager` agent, following the `release-and-deploy` skill.

1. From the commits above, determine the semantic-version bump (MAJOR breaking / MINOR feature / PATCH
   fix). If the user specified a level, honor it but flag any mismatch with what the changes imply. Note
   if the project is pre-`1.0.0`.
2. Update `CHANGELOG.md`: move the `Unreleased` items into a new dated version section, grouped under
   Added / Changed / Fixed / Deprecated / Removed / Security. Create the changelog if it doesn't exist.
3. Bump the version in the project's version file (`package.json`, `pyproject.toml`, `VERSION`, etc.).
4. Run the release checklist and report each item's status, calling out blockers:
   CI gates green · version bumped · changelog updated · migrations reversible · rollback path confirmed ·
   docs updated · post-deploy monitoring planned.
5. Confirm the **rollback path** before recommending the ship.

Do **not** create tags, push, or deploy yourself — present the exact commands (including `commands.deploy`
from `sdlc.config.json`) and let the user run them. The working tree should be clean before tagging;
warn if it isn't.
