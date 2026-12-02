// Release Notes From Real Life — make.fun entry
// One brutally honest changelog line for an everyday habit.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v2.1.0 — Fixed: 'I'll start Monday' loop. 47 Mondays shipped, zero starts. Known issue: next Monday. [BUG-118]";

// The gate: UTF-8 text, 1 to 160 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  console.error(`entry is ${ENTRY.length} characters, must be 1-160`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error("entry is only whitespace");
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
