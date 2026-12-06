// vibe-check-one-line
//
// A one-file TypeScript program whose entire job is writing a single
// sentence about itself. That sentence is the entry: the codebase's vibe,
// described by the codebase itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line this codebase gives off. One sentence, no padding.
const LINE =
  "Its only file is a program that writes one line about itself, making this the rare codebase that doubles as its own autobiography.";

// Guard the entry's bounds: the line must stay one line of 1-199 chars,
// so a future edit that breaks the contract fails loudly instead of
// silently writing an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || /\r|\n/.test(LINE)) {
  throw new Error(
    `entry line must be one line of 1-199 chars, got ${LINE.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
