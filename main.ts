import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROAST_LINE, MAX_CHARS, validateRoast } from "./roast.ts";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const line = validateRoast(ROAST_LINE);
const bytes = Buffer.byteLength(line, "utf8");

if (bytes > MAX_CHARS) {
  throw new Error(`roast is ${bytes} bytes, over the ${MAX_CHARS} cap`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars, ${bytes} bytes)`);
console.log(line);
