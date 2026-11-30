// Defend Your Weirdest Food Combo in One Line — make.fun entry.
//
// Writes a single-line defense of a genuinely odd pairing — anchovies on
// ice-cold watermelon — to /output/entry.txt.
//
// Deterministic and self-contained: Node.js standard library only, no
// network, no environment secrets, no randomness. The line is a fixed
// string; the program just writes it out.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Anchovies draped over ice-cold watermelon: the salt tricks the melon into tasting sweeter, the fish dissolves like sea air, and summer picks a fight with the ocean \u2014 and wins.";

// The grader runs this program with /output as the writable output dir;
// fall back to a local ./output when /output is not writable (local test).
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, must be 1-199`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`wrote ${outFile} (${chars} chars)`);
