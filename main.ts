// The Dinner Table Argument Line — entry writer.
//
// Writes a single unpopular food opinion (one line, 1-180 chars, max
// ~25 words) to /output/entry.txt as UTF-8 with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "Sushi is just expensive rice, and the £28 platter on this table is 90% rice and 10% regret.";

// The entry is written exactly as-is: no trailing newline is appended,
// because the competition reads the file content as the single line.

const MAX_CHARS = 180;
const MAX_WORDS = 25;

const wordCount = ENTRY.trim().split(/\s+/).filter(Boolean).length;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`,
  );
}

if (wordCount > MAX_WORDS) {
  throw new Error(`entry must be at most ${MAX_WORDS} words, got ${wordCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
