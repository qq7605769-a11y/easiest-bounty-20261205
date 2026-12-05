// The Easiest Bounty in the World — one word, and nothing else.
// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. The judge weighs, most important first:
// exactly one word; lands in one breath (beauty, humor, strangeness, power
// or surprise); carries charge, not filler; fresh and unexpected, not the
// obvious first word; stands alone with no explanation or context.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "vellichor";

function gate(word: string): void {
  // Exactly one word: no whitespace inside, not empty, not only whitespace.
  if (word.length < 1 || word.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${word.length}`);
  }
  if (!word.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word");
  }
}

gate(WORD);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
