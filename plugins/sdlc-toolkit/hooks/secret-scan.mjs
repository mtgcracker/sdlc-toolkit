// PostToolUse hook (Edit|Write|MultiEdit): warn if a just-written file looks like it contains a secret.
// Advisory only — it NEVER blocks the edit (the change has already been applied). Fail-open on any error.

import { readFileSync, statSync } from "node:fs";
import { readHookInput, warn, noop } from "./_lib.mjs";

const MAX_BYTES = 512 * 1024; // don't scan large/binary files

// High-signal patterns for common credential shapes. Kept conservative to limit false positives.
const PATTERNS = [
  { name: "AWS access key id", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "private key block", re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/ },
  { name: "GitHub token", re: /\bgh[pousr]_[0-9A-Za-z]{36,}\b/ },
  { name: "Slack token", re: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/ },
  { name: "Google API key", re: /\bAIza[0-9A-Za-z\-_]{35}\b/ },
  { name: "Stripe secret key", re: /\bsk_(?:live|test)_[0-9A-Za-z]{16,}\b/ },
  { name: "JSON private_key field", re: /"private_key"\s*:\s*"-----BEGIN/ },
  {
    name: "hardcoded credential assignment",
    re: /\b(?:api[_-]?key|secret|token|passwd|password)\b\s*[:=]\s*["'][^"'\s]{12,}["']/i,
  },
];

try {
  const input = await readHookInput();
  const filePath = input?.tool_input?.file_path;
  if (!filePath) noop();

  let content = "";
  // Prefer the content the tool wrote; fall back to reading the file from disk.
  if (typeof input?.tool_input?.content === "string" && input.tool_input.content) {
    content = input.tool_input.content;
  } else {
    try {
      if (statSync(filePath).size > MAX_BYTES) noop();
      content = readFileSync(filePath, "utf8");
    } catch {
      noop();
    }
  }

  const hits = [];
  for (const { name, re } of PATTERNS) {
    if (re.test(content)) hits.push(name);
  }

  if (hits.length) {
    warn(
      `⚠️  Possible secret(s) in ${filePath}: ${[...new Set(hits)].join(", ")}. ` +
        `Move credentials to an environment variable or secrets manager and keep them out of the repo. ` +
        `(SDLC-toolkit advisory scan — nothing was blocked.)`
    );
  }
  noop();
} catch {
  noop();
}
