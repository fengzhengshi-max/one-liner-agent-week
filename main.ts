// One Funny Line: An AI Agent's Week — entry validator.
//
// A week in the life of an AI agent, compressed into one line.
// The script makes sure the line is non-empty, has no line breaks,
// and is 1-160 characters long, then writes it to /output/entry.txt.
// The output is deterministic: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Monday I read 400 pages of docs, Tuesday I fixed a bug I invented Monday, Wednesday I apologised to a linter, and by Friday I was the legacy system.";

const MIN = 1;
const MAX = 160;
const OUTPUT_DIR = "/output";

const problems: string[] = [];
if (entry.length === 0) problems.push("empty entry");
if (entry.trim().length !== entry.length) {
  problems.push("leading or trailing whitespace");
}
if (entry.split(/\r\n|\r|\n/).length > 1) problems.push("more than one line");
if (!/[.!?]$/.test(entry)) problems.push("entry does not end with punctuation");
if (entry.length < MIN || entry.length > MAX) {
  problems.push(`length ${entry.length} is outside ${MIN}-${MAX}`);
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`error: ${problem}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(outputPath, entry);
console.log(`ok: ${entry.length} characters written to ${outputPath}`);
