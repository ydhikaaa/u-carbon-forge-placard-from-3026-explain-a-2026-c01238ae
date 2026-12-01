// Placard from 3026 — museum wall card entry.
//
// A single deadpan sentence, written as if by a curator in the year 3026,
// labelling an utterly ordinary object from 2026: the charging cable.
// The program's whole job is to place that one sentence, unchanged, into
// /output/entry.txt so the exhibit record matches the wall card exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wall card text. One sentence, no trailing newline: the label ends
// where the sentence ends.
const CARD_TEXT =
  "Charging cable (2026): a white rubber cord one metre long, tipped with a small metal plug, that fed power to the household telephone and frayed, without exception, at the neck; every home kept a drawer of dead ones and one survivor that worked only when held at an angle.";

// Exhibit rules for the card: 1..280 characters of real text, delivered as
// exactly one sentence. Anything else is a misprint and must not be filed.
function checkCard(text) {
  const chars = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("placard is blank");
  }
  if (chars < 1 || chars > 280) {
    throw new Error(`placard length ${chars} outside 1..280`);
  }
  // A wall card is a single line of print; a stray line break would split it.
  if (/[\r\n]/.test(text)) {
    throw new Error("placard must fit on one line");
  }
  // Count sentence terminators; a wall card gets precisely one, at the end.
  const terminators = text.match(/[.!?]/g) || [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence ending in a period");
  }
  return chars;
}

function run() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const count = checkCard(CARD_TEXT);
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline is appended — the file is the sentence, byte for byte.
  writeFileSync(target, CARD_TEXT, "utf8");
  // Read the filed copy back: a short or altered write must never reach the
  // exhibit record unnoticed.
  if (readFileSync(target, "utf8") !== CARD_TEXT) {
    throw new Error("filed placard does not match the wall card text");
  }
  console.log(`placard filed: ${count} chars, one sentence`);
}

run();
