// programmer-horoscope-one-liner
// Writes one original one-line programmer horoscope to /output/entry.txt.
// Node stdlib only, deterministic, no network, nothing read from outside
// this repository. The line is a constant written from scratch in this run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Your stars say the deploy you shipped Friday will page you Sunday, from the one endpoint you swore nobody uses anymore.";

const OUT = "/output/entry.txt";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only whitespace.
function gate(text) {
  if (typeof text !== "string") return "not a string";
  if (text.length < 1 || text.length > 159) return `length ${text.length} outside 1-159`;
  if (text.trim().length === 0) return "only whitespace";
  return null;
}

const problem = gate(LINE);
if (problem) {
  console.error(`gate failed: ${problem}`);
  process.exit(1);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Verify what was written by reading it back.
const written = readFileSync(OUT, "utf8");
if (written !== LINE) {
  console.error("verification failed: written file differs from the line");
  process.exit(1);
}
const backProblem = gate(written);
if (backProblem) {
  console.error(`verification failed: gate on written file: ${backProblem}`);
  process.exit(1);
}

console.log(`wrote ${written.length} chars to ${OUT}`);
