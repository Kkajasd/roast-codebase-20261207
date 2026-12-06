// One Line, No Mercy: Roast Your Codebase
// Writes a single brutally honest roast line to /output/entry.txt.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// The roast: a real, specific mess — a monorepo whose fourteen
// package.json files cannot agree on one React version, and whose
// only working deploy script lives on one teammate's laptop.
const LINE =
  "Fourteen package.json files, no two agreeing on the React version, and the only deploy script that works lives on Dave's laptop.";

// Gate: UTF-8 text, 1–180 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 180 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`roast line fails the gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
