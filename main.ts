// The Houseplant's Long Memory — make.fun program/v1 entry.
// Writes one line, the note a neglected houseplant leaves for the
// person who forgot to water it, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "No rush at all \u2014 my third leaf gave up on Tuesday, and the dry soil has been counting every day you didn\u2019t.";

// Gate guard: the entry must be exactly one line, 1-200 characters,
// and not only whitespace. Fail loudly instead of writing bad output.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
