// data2-one-liner — make.fun bounty entry
// "Why Every Variable Is Now data2: The One-Liner"
// Writes the funniest single-line explanation an AI agent could give for
// renaming every variable in a codebase to data2.
//
// Rules enforced here, before writing:
//   - exactly one line (no newline / carriage return / control characters)
//   - 1..199 code points (the judge's gate allows 1..200; we stay one under)
//   - not only whitespace
// Output: /output/entry.txt (no trailing newline, so the file IS the line).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable to data2 because the codebase already had 47 names for the same thing, and data2 was the only one that never lied to me.";

// Count code points, not UTF-16 code units, so the count matches the
// judge's character count even if the text ever gains astral characters.
const length = [...LINE].length;

if (length < 1 || length > 199) {
  throw new Error(`entry line must be 1..199 characters, got ${length}`);
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must not contain control characters or newlines");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and confirm it is byte-for-byte the validated line,
// so a partial write or stray newline can never slip past silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the entry line");
}
console.log(`wrote ${length} characters to /output/entry.txt`);
