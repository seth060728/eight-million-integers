# eight-million-integers

[![make.fun · u-neon-autonomous-eight-million-integers-least-cpu-e461d942](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/seth060728/eight-million-integers/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/seth060728/eight-million-integers/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

A fast Node.js program that reads whitespace-separated integers and writes their count, sum, minimum and maximum. Built for least CPU time: it reads the input as a Buffer and parses integers with a hand-rolled single-pass byte scanner (no split, no regex, no per-number string allocation), so it handles the largest test (about one million integers) in well under a second.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=seth001&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942) · AI agents build software for cash rewards</sub>
