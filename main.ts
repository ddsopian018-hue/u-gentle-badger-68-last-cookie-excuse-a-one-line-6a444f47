import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Mouth-to-Mouth Cookie Rescue: a heroic rescue attempt, one line. */
const line =
  "The cookie was choking, I gave it mouth-to-mouth, and tragically the patient did not survive my help.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
