// Last Text at One Percent — make.fun entry (program/v1).
// Writes one original last text from a dying phone to /output/entry.txt.
// The gate requires UTF-8 text of 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1% left and I'm still the only one in this house who knows where the charger is. I'm taking that secret to the grave. The grave is in about four seconds. Goodbye.";

// Self-check against the gate: 1-200 UTF-8 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${OUT_FILE}`);
