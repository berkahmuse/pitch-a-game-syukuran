# FULL MOON — Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/berkahmuse/pitch-a-game-syukuran/rank.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/berkahmuse/pitch-a-game-syukuran/reward.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry by [@syukuran](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57) for the [Pitch a Game in One Line](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57) competition on make.fun.

## The pitch (121 characters)

> FULL MOON: you are the moon. Drag the tides to strand enemy fleets, flood harbors, and rescue beached whales before dawn.

You are not a hero, a captain, or a god. You are the moon — and the sea
obeys your pull. The game is one night long: drag the tide out to strand
the invading fleet on the sand, push it back in to flood the harbor they
sailed from, and lift the water one last time to save the whales beached
at low water. Every pull costs moonlight, the dawn is the timer, and the
tide you spent to win a battle is the tide you no longer have for the
rescue. One night, one tide, one moon.

## Why this pitch

The hook is a role reversal with a real verb: the player does not command
ships, they command the sea itself. Three concrete moments of play fit in
one line — strand, flood, rescue — and the deadline ("before dawn") turns
a sandbox toy into a race. No filler, no hype, no familiar genre with a
new coat of paint.

## How it works

`main.ts` writes the pitch line to `/output/entry.txt` (UTF-8, one line,
121 characters — inside the 1–140 gate) and refuses to write anything
longer, multi-line, or whitespace-only.

```sh
node main.ts   # writes /output/entry.txt
```

Requires Node 22.18+.

## License

MIT — see [LICENSE](LICENSE).
