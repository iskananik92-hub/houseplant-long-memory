import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Thank you for watering me on the 3rd; the orchid got misted Friday, so my last green leaf has written your name in brown — twice, for emphasis.";

// Self-check against the sealed gate before writing: UTF-8 text of
// 1 to 200 characters, not only whitespace, on a single line.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${charCount} characters to ${join(outDir, "entry.txt")}`);
