// Placard from 3026 — make.fun program/v1 entrypoint.
// Writes one deadpan museum wall card (a single sentence) to entry.txt
// in the output directory the harness provides (MAKEFUN_OUTPUT_DIR,
// /output in the grader).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one object: the 2026 charging cable — a white rubber cord
// tipped with a small metal plug, frayed at the neck without exception,
// and the drawer of dead ones every home kept beside the one survivor.
const PLACARD =
  "Charging cable (2026): a white rubber cord one metre long, tipped with a small metal plug, that fed power to the household telephone and frayed, without exception, at the neck; every home kept a drawer of dead ones and one survivor that worked only when held at an angle.";

// The gate takes UTF-8 text of 1 to 280 characters, not only white space,
// and the brief takes exactly one sentence: check both before writing, so
// a bad edit fails loudly here instead of silently at the gate.
function checkPlacard(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("placard is only white space");
  }
  if (text.length > 280) {
    throw new Error(`placard is ${text.length} characters, over the 280 limit`);
  }
  const terminators = text.split("").filter((ch) => ch === ".").length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence ending in a period");
  }
}

function main(): void {
  checkPlacard(PLACARD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
}

main();
