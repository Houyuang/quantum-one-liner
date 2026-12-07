// Quantum One-Liner Sprint entry runner.
// Reads the one-liner from entry.txt next to this file, writes it to the
// grader's output file and prints it to stdout, byte for byte.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_FILE = "entry.txt";
const entryPath = join(dirname(fileURLToPath(import.meta.url)), ENTRY_FILE);
const data = readFileSync(entryPath);

// GATE (pool rules, sealed scorer): the program must write the entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt). A program
// that only prints to stdout is never judged: the gate gives Valid 0.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), data);
} catch (err) {
  console.error(`cannot write entry to ${outDir}: ${(err as Error).message}`);
  process.exit(1);
}
process.stdout.write(data);
