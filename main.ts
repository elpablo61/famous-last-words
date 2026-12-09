import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "I deployed the fix at 4:59 PM on Friday. The tests passed, I wrote them. The database is gone.";

// One-liner gate: the entry must be non-empty and at most 140 chars.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} is outside the 1-140 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
