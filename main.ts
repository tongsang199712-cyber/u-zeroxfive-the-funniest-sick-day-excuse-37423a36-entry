// The Funniest Sick-Day Excuse — make.fun entry
// Writes a single one-line sick-day excuse to /output/entry.txt.
//
// The line was written to win the judge's brief: a reason to call in sick
// a boss might half believe and a coworker would laugh at, built on a fresh
// idea (no fever, no dog, no dead grandmother), with the twist landing on
// the last words, in the voice of a real person typing a message to work.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Calling in sick — my toddler drew a moustache on me in permanent marker while I slept, so until it fades I look like a cartoon villain.";

function main(): void {
  // The gate counts characters: 1–200, UTF-8, not only whitespace.
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`excuse is ${line.length} characters, must be 1-200`);
  }
  if (!/\S/.test(line)) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("excuse must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  // Leave the output readable by every user: the grader collects it as
  // another user than the one this program runs as.
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} characters to ${outPath}`);
}

main();
