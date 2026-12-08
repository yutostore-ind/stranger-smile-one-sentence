// One sentence that makes a stranger smile.
// Entry for make.fun competition:
// u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// The program writes exactly one sentence (max 280 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Somewhere out there, someone is having a better day just because they crossed paths with you — and today, that someone is me.";

// The gate requires 1–280 characters of UTF-8 text, one sentence only.
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`Sentence must be 1-280 characters, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
console.log(SENTENCE);
