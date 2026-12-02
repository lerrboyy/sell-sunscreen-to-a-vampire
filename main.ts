// Sell Sunscreen to a Vampire — make.fun one-liner entry.
//
// The program writes exactly one line to /output/entry.txt: a deadpan
// customer review from a 400-year-old vampire who survived his own
// daytime wedding thanks to Daybreak SPF 90. No trailing newline,
// no randomness, no network — the same bytes on every run.
//
// The file is written as plain JavaScript-compatible syntax (no
// TypeScript-only annotations) so `node --check` passes on it as well
// as the harness running it directly. Before writing, the program
// self-checks the competition gate itself: 1-199 characters, one line,
// not only whitespace — and refuses to write an invalid entry.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was skeptical \u2014 I'm 400 years old and allergic to daylight \u2014 but Daybreak SPF 90 got me through my own daytime wedding. Five stars. Did not burst into flames.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const MAX_CHARS = 199;

function checkGate(text) {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function clearOutputDir(dir) {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main() {
  checkGate(ENTRY);
  clearOutputDir(OUTPUT_DIR);
  const target = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${target}`);
}

main();
