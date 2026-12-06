// Quantum One-Liner Sprint entry runner.
// Reads the one-liner from entry.txt next to this file and prints it
// to stdout exactly as stored, so the program's output is the entry.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_FILE = "entry.txt";
const entryPath = join(dirname(fileURLToPath(import.meta.url)), ENTRY_FILE);
process.stdout.write(readFileSync(entryPath, "utf8"));
