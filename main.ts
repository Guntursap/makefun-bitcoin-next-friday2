import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$43,720 — After sliding from $47.6k to $45.5k in a day, forced selling into thin pre-Christmas liquidity should flush one more leg before any real bid returns Friday.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
