// PostToolUse hook (Edit|Write|MultiEdit): format the just-changed file using the project's formatter.
// Runs commands.format from sdlc.config.json against the single changed file. Silent no-op if no
// formatter is configured. Advisory and fail-open — a formatter error never blocks the user.
//
// commands.format may contain a "{file}" placeholder for the changed file's path; if it has none,
// the quoted path is appended. Examples:
//   "npx prettier --write {file}"
//   "black"                         -> runs: black "path/to/file"

import { spawnSync } from "node:child_process";
import { readHookInput, loadSdlcConfig, noop } from "./_lib.mjs";

try {
  const input = await readHookInput();
  const filePath = input?.tool_input?.file_path;
  if (!filePath) noop();

  const cfg = loadSdlcConfig(input.cwd);
  const format = cfg?.commands?.format;
  if (!format || typeof format !== "string") noop();

  const quoted = `"${filePath.replace(/"/g, '\\"')}"`;
  const command = format.includes("{file}")
    ? format.split("{file}").join(quoted)
    : `${format} ${quoted}`;

  // shell:true so the configured command string runs on Windows/macOS/Linux alike.
  spawnSync(command, {
    cwd: input.cwd || process.cwd(),
    shell: true,
    timeout: 55000,
    stdio: "ignore",
  });

  // Whatever happened, do not disrupt the session.
  noop();
} catch {
  noop();
}
