// Cat-review one-liner entry for make.fun.
// Emits a single fixed review line to entry.txt. Stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Five stars for the warm laptop, one star for typing on it while I'm asleep — would sit again.";

function assertUsable(text: string): void {
  const size = [...text].length;
  if (size === 0 || size > 120) {
    throw new Error(`review must be 1-120 characters, got ${size}`);
  }
  if (!text.trim()) {
    throw new Error("review must contain more than whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("review must stay on one line");
  }
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
assertUsable(REVIEW);
mkdirSync(targetDir, { recursive: true });
// Write the exact UTF-8 bytes with no trailing newline added.
writeFileSync(join(targetDir, "entry.txt"), REVIEW, "utf8");
