// SessionStart hook: give a one-glance reminder of the SDLC workflow and Definition of Done.
// Advisory, fail-open. Adds context for the agent; never blocks.

import { readHookInput, loadSdlcConfig, addContext, noop } from "./_lib.mjs";

try {
  const input = await readHookInput();
  const cfg = loadSdlcConfig(input.cwd);
  const cmds = (cfg && cfg.commands) || {};
  const configured = Object.entries(cmds)
    .filter(([, v]) => v)
    .map(([k]) => k);

  const configLine = configured.length
    ? `Project commands available in sdlc.config.json: ${configured.join(", ")}.`
    : `No sdlc.config.json detected — run /sdlc-init to set up build/test/lint/deploy commands.`;

  addContext(
    "SessionStart",
    [
      "SDLC Toolkit is active. Follow the lifecycle: Design → Implement → Review → Deploy → Maintain.",
      "Commands: /spec /adr /plan-work (design) · /tdd (implement) · /review /security-review · /release.",
      "Definition of Done: acceptance criteria met (incl. errors/edges), tests pass, lint/format/type-check pass,",
      "reviewed, docs/CHANGELOG updated, no secrets or dead code left, rollback path known.",
      configLine,
    ].join(" ")
  );
} catch {
  noop();
}
