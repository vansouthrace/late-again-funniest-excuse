import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the funniest excuse for being late to work, straight-faced.
// Cap is under 160 characters: this line is 148, so it always passes the gate.
const line =
  "Sorry I'm late — the bus driver took a wrong turn, apologised, took another wrong turn apologising for the first one, and by then we were on a tour.";
if (line.length < 1 || line.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exactly the line, no trailing newline, so the gate counts 148 characters.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
