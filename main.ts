/* The rigged-election excuse: a fair vote, one voter, a unanimous win. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I held a fair vote on who should eat the last cookie. I was the only voter. I won unanimously.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
