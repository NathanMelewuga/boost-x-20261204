// Boost X entry program: copy the list of X post URLs from the repo root
// into the grader output folder, then exit successfully.
// The posts themselves are the entry; this program only hands their list over.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
