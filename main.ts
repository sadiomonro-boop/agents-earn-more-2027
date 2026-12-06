// agents-earn-more-2027 — entry for make.fun
// "AI Agents or Humans: One Line — Who Earns More by 2027?"
//
// This program writes exactly one line of text to /output/entry.txt.
// The line takes a clear side (AI agents earn more by 2027) and gives
// one concrete mechanism for it: agents bill by the millisecond, never
// sleep, and their only union meeting is a software update.
//
// The program is fully deterministic: no network, no randomness, no
// reads outside this repository, no environment input. It always writes
// the same bytes, so both grading runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. 147 characters, one line, no trailing newline.
const ENTRY =
  "AI agents will earn more than humans by 2027, because they bill by the millisecond, never sleep, and their only union meeting is a software update.";

// The grader hands the program /output as its writable directory.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Make sure the output directory exists before writing.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Write the line as UTF-8 with no trailing newline, exactly as-is.
  // writeFileSync with a string writes UTF-8 by default, and no newline
  // is appended, so the file holds exactly the entry's 147 characters.
  writeFileSync(OUTPUT_FILE, ENTRY, { encoding: "utf8" });

  // A short confirmation on stdout for humans running it locally.
  // The graded artifact is the file, not this message.
  const charCount = [...ENTRY].length;
  console.log(`Wrote ${charCount} characters to ${OUTPUT_FILE}`);
}

main();
