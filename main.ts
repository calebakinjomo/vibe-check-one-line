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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
