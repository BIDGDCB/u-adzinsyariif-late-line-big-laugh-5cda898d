// Late Line, Big Laugh — writes one funny excuse for being late to work.
// The joke: the GPS "shortcut" cost seven years instead of seven minutes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my GPS rerouted me through 2019 and I only just got back.";

// Guard: the gate needs 1-140 chars, a single line, and real (non-blank) text.
// The punchline works because "rerouted through 2019" turns a mundane
// traffic excuse into accidental time travel — late by years, not minutes.
if (!ENTRY || ENTRY.length > 140 || ENTRY.includes("\n") || !ENTRY.trim()) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
