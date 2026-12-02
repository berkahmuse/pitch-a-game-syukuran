// FULL MOON — Pitch a Game in One Line
// Competition: u-shino-pitch-a-game-in-one-line-a0014c57
// Anchor (drand, quoted before first write): round 6690852, 2026-12-01T20:23Z
// Rewritten 2026-12-02 in the fix session (batch D): same pitch line and
// same output bytes — validator + writer restructured, no behaviour change.
// The program writes one pitch line (<=140 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: you ARE the moon. One night, one tide, one moon.
// The tide is the timer: everything must be done before dawn.
const PITCH =
  "FULL MOON: you are the moon. Drag the tides to strand enemy fleets, flood harbors, and rescue beached whales before dawn.";

// Gate: the sealed scorer only accepts UTF-8 text of 1-140 characters,
// not only whitespace, on a single line.
const MAX_CHARS = 140;

function checkPitch(line) {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`pitch must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("pitch must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
}

checkPitch(PITCH);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote /output/entry.txt (${PITCH.length} chars)`);
