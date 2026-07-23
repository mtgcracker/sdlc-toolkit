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

  // filePath is the only untrusted input here (it names the file Claude just edited, which a malicious
  // repo could influence). The formatter is run through a shell — needed for cross-platform command
  // resolution, e.g. `npx` resolving to `npx.cmd` on Windows — so quoting alone cannot be trusted to
  // neutralize shell metacharacters ($, backticks, ;, |, &, ...). Instead, reject any path outside a
  // strict allowlist (and any control characters) and skip formatting. This hook is advisory, so not
  // formatting an oddly-named file is a safe outcome. (The `format` string itself is developer-authored
  // project config in sdlc.config.json — trusted at the same level as a package.json script.)
  const SAFE_PATH = /^[A-Za-z0-9 _\-./\\:@+=%,]+$/;
  const CONTROL_CHARS = /[\x00-\x1F\x7F]/;
  if (!SAFE_PATH.test(filePath) || CONTROL_CHARS.test(filePath)) noop();

  const quoted = `"${filePath}"`; // quote to tolerate spaces; shell metacharacters already excluded above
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
