import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never the working directory.
// scriptDir anchors the entry to its own location; the output goes only
// to MAKEFUN_OUTPUT_DIR, never into this directory.
const scriptDir: string = dirname(fileURLToPath(import.meta.url));

const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE: string =
  "Bitcoin prints $46,000 next Friday, December 18, because the Fed's December 9 hike to 4.00-4.25% keeps real rates high into the monthly options expiry.";

// The competition requires one line of 1-160 characters.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
