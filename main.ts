// One Line: The Funniest Excuse for Being Late
// Bounty: u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64
// Gate: entry.txt 1-200 chars, ONE line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — I sat in the parking lot for 15 minutes feeling too guilty to come in late.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
