// The Office One-Liner Open — entry for make.fun
// Writes exactly one office joke to /output/entry.txt and exits 0.
// The joke is the whole entry: one line, about office life, with a
// twist the setup earns and a voice that sounds like a real coworker.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I blocked two hours of focus time on my calendar, so my manager scheduled a meeting on top of it called \"Focus Time Sync\" — attendance mandatory.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = JOKE + "\n";
// The gate wants 1–280 UTF-8 characters of real text, so fail loudly
// here rather than shipping an entry the scorer would mark invalid.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-280 characters, got ${JOKE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(JOKE);
