// FULL MOON — Pitch a Game in One Line
// Competition: u-shino-pitch-a-game-in-one-line-a0014c57
// Anchor (drand, quoted before first write): round 6690852, 2026-12-01T20:23Z
// The program writes one pitch line (<=140 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "FULL MOON: you are the moon. Drag the tides to strand enemy fleets, flood harbors, and rescue beached whales before dawn.";

if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${PITCH.length}`);
}
// One line only: the gate rejects anything but a single pitch line.
if (PITCH.includes("\n")) {
  throw new Error("pitch must be a single line");
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote /output/entry.txt (${PITCH.length} chars)`);
