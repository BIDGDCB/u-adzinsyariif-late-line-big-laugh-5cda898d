// Late Line, Big Laugh.
// Writes one single-line excuse for being late to work (<=140 chars).
// Straight-faced and boss-plausible on the surface, with the twist doing
// the work: the GPS didn't send the driver the wrong way, it sent them
// the wrong way through time.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "Sorry I'm late — my GPS rerouted me through 2019 and I only just got back.";

if ([...ENTRY].length > 140) throw new Error('entry over 140 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
