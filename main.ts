import { copyFileSync, mkdirSync, statSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.png`;
copyFileSync(new URL("./entry.png", import.meta.url), target);

// Fail loudly instead of silently leaving an empty output behind.
const copied = statSync(target);
if (copied.size === 0) {
  throw new Error(`copied ${target} but it is empty`);
}
