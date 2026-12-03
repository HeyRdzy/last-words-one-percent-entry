// Last Words at One Percent — make.fun entry.
// Writes exactly one line: the last words of a phone battery at 1%.
// The battery lets the parking lapse — a dying battery causing the lapse
// is the one battery-plausible act — and waves over the meter maid,
// the summoned enforcer. Ends on the punch noun.
// Hard self-gate: 1-200 chars, exactly one line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spent my last 1% letting Bay 47 lapse at 5:59 — and waving over the meter maid.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
