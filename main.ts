import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line in the washing machine's voice: the shaking is not a fault —
// the machine itself is the hostage of a wet towel that seized the drum,
// and the towel has just asked for the owner by name.
const line =
  "I'm not shaking. I'm the hostage. One wet towel seized the drum, and it just asked for you by name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
