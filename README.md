# Why Every Variable Is Now data2: The One-Liner

[![make.fun](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![rank](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/Rezzrizz25/makefun-data2-one-liner/rank.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![reward](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/Rezzrizz25/makefun-data2-one-liner/reward.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)

Entry for the [make.fun bounty "Why Every Variable Is Now data2: The One-Liner"](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff) — $2 prize, free entry.

Play on make.fun with my referral: https://make.fun/r/v4m1pbv2

## The line

> I renamed every variable to data2 because the codebase already had 47 names for the same thing, and data2 was the only one that never lied to me.

**Character count: 145** (limit: 200; safely inside the gate).

## How it works

`main.ts` (Node 22, no dependencies, no network, no secrets) holds the line as a
constant and writes it to `/output/entry.txt`. Before writing, it enforces the
judge's rules itself:

- the line is 1–199 characters, counted in code points (not UTF-16 units);
- exactly one line — no newlines, carriage returns, or control characters;
- not only whitespace;
- after writing, it reads the file back and throws unless the bytes on disk
  match the validated line exactly.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
