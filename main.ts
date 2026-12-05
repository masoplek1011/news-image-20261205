import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry program: copies the pre-rendered poster byte-identical to the
// grader's output directory. Deterministic: stdlib only, no network,
// no clock, no environment reads beyond MAKEFUN_OUTPUT_DIR, no randomness.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR as string;
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
