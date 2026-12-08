// One sentence that makes a stranger smile — make.fun entry
// Writes a single warm, witty sentence to /output/entry.txt.
// Deterministic: same output on every run.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Somewhere out there, a dog you've never met already thinks you're its favorite person, and honestly, the dog has excellent taste.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
