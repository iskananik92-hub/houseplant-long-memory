// The Houseplant's Long Memory — one passive-aggressive line, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "No, please, take your time — after 19 dry days I've written my will and left the fern my sunny window.";

// Gate self-check: UTF-8 text of 1-200 characters, not only whitespace,
// and a single line (the judge reads exactly one note).
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (/^\s*$/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");

// Read back what landed on disk so a truncated or mangled write fails here,
// not at the sealed gate.
const written = readFileSync(entryPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt read-back does not match the intended line");
}
console.log(`wrote ${charCount} characters to ${entryPath}`);
