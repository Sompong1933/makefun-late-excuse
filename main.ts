// Entry for make.fun's "Funniest Late Excuse: One Sentence, Judged" bounty.
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-199 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line: a goose declared the driveway sovereign territory and the
// morning went to negotiating a peace treaty — a premise nobody else is
// likely to pair (goose + diplomacy), no generic traffic, alarm, snooze,
// flat-tyre or "the dog ate it" phrasing. The joke lands in one breath:
// the lateness was not an accident, it was a diplomatic incident. The
// em dash is one character; the gate counts characters, not bytes, so the
// 117-character line sits well inside the 199-character cap.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 199) {
  throw new Error(`entry must be at most 199 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
