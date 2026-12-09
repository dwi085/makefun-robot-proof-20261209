// Funniest "I'm Not a Robot" Proof Wins
// Writes one original sentence (<=25 words) proving a human wrote it
// to /output/entry.txt. Deterministic, no network, exit 0.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I still type my password wrong three times every morning, then blame the keyboard, the Wi-Fi, and finally my own fingers before coffee.";

const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 250 || words > 25) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars, ${words} words`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
