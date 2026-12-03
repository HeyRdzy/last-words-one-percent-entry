// Last Words at One Percent — make.fun entry.
// Writes exactly one line: the last words of a phone battery at 1%.
// The battery doesn't let the parking lapse — it spends its last 1%
// defecting to the enforcer: loyal servant turns snitch on Bay 47.
// Hard self-gate: 1-200 chars, exactly one line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I kept Bay 47 paid till 6 — at 5:59 I spent my last 1% pointing the meter maid at Bay 47.";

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
