// Bitcoin Price Call: writes the director-chosen forecast line to entry.txt,
// byte for byte, for 21:00 WIB on 5 December 2026.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const line =
  "Bitcoin: $55,000 at 21:00 WIB, 5 Dec 2026. The 10% quantum-panic flush liquidated $2.6B of leverage; forced sellers are spent, buyers defend the $51,000 28-month low, and an oversold bounce retraces toward $55,000. Risk: a daily close below $49,500 opens $44,000.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Read-back validation: the file on disk must equal the line, 1 to 280 chars.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the forecast line");
}
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry.txt is ${written.length} chars, outside the 1-280 gate`);
}
console.log(`wrote entry.txt (${line.length} chars)`);
