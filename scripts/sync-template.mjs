#!/usr/bin/env node
// Regenerate template/ from the plugin so the two never drift.
//
// The plugin (plugins/sdlc-toolkit/) is the single source of truth. Agent/command/skill files are
// byte-identical between the plugin and a project's .claude/ folder; only the hook wiring differs
// (${CLAUDE_PLUGIN_ROOT} for the plugin vs. ${CLAUDE_PROJECT_DIR}/.claude for a copied template).
//
// Run from anywhere:  node scripts/sync-template.mjs
// Maintainers should run this after editing anything under plugins/sdlc-toolkit/ and commit the result.

import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(repoRoot, "plugins", "sdlc-toolkit");
const templateClaude = join(repoRoot, "template", ".claude");

function resetDir(dir) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

// 1. Copy the identical component directories into template/.claude/.
resetDir(templateClaude);
for (const sub of ["agents", "commands", "skills", "hooks"]) {
  cpSync(join(plugin, sub), join(templateClaude, sub), { recursive: true });
}

// 2. Derive template/.claude/settings.json from the plugin's hooks.json, repointing the hook paths
//    from ${CLAUDE_PLUGIN_ROOT}/hooks to ${CLAUDE_PROJECT_DIR}/.claude/hooks. hooks.json already has
//    the { "hooks": { ... } } shape that settings.json expects, so this stays a single source of truth.
const hooksJson = readFileSync(join(plugin, "hooks", "hooks.json"), "utf8");
const settings = hooksJson.split("${CLAUDE_PLUGIN_ROOT}/hooks").join("${CLAUDE_PROJECT_DIR}/.claude/hooks");
JSON.parse(settings); // fail loudly if the transform produced invalid JSON
writeFileSync(join(templateClaude, "settings.json"), settings.trimEnd() + "\n");

// 3. Copy the example config alongside the template for the fork-and-copy path.
cpSync(join(repoRoot, "sdlc.config.example.json"), join(repoRoot, "template", "sdlc.config.example.json"));

console.log("template/ regenerated from plugins/sdlc-toolkit/:");
console.log("  - .claude/{agents,commands,skills,hooks}  (copied)");
console.log("  - .claude/settings.json                   (derived from hooks.json)");
console.log("  - sdlc.config.example.json                (copied)");
console.log("template/CLAUDE.md is authored by hand and left untouched.");
