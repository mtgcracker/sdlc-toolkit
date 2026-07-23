// Shared helpers for SDLC-toolkit hooks.
// Every hook is ADVISORY and must FAIL OPEN: on any error it exits 0 and does nothing,
// so a missing Node feature, malformed input, or absent config never blocks the user's work.

import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Read all of stdin and parse it as the hook's JSON payload. Returns {} on any problem. */
export async function readHookInput() {
  try {
    const chunks = [];
    for await (const chunk of process.stdin) chunks.push(chunk);
    const raw = Buffer.concat(chunks).toString("utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Load sdlc.config.json from the given project dir. Returns {} if absent or invalid. */
export function loadSdlcConfig(cwd) {
  try {
    const raw = readFileSync(join(cwd || ".", "sdlc.config.json"), "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** Emit a non-blocking warning the user will see, then exit successfully. */
export function warn(message) {
  process.stdout.write(JSON.stringify({ systemMessage: message }));
  process.exit(0);
}

/** Add context for Claude (used by SessionStart), then exit successfully. */
export function addContext(eventName, text) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: { hookEventName: eventName, additionalContext: text },
    })
  );
  process.exit(0);
}

/** Exit doing nothing at all. The default, safe outcome. */
export function noop() {
  process.exit(0);
}
