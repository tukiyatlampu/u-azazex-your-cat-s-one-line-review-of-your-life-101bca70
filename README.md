[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/tukiyatlampu/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/tukiyatlampu/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

# Your Cat's One-Line Review of Your Life Choices

One line of feline judgment on a human's career, money and
relationships — for
[u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
($2, make.fun).

## Entry

`main.ts` holds the review as a const, validates it (one line,
star verdict, counted ledger, life choices judged, final act)
and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The line, 182
characters:

> One star: you chose the promotion, your mortgage, and a
> boyfriend allergic to me. I logged 2,555 cold dinners, then
> changed my microchip address to the neighbor's; she serves at
> six.

Why it should win: the cat kept receipts. Your promotion, your
mortgage and your allergic boyfriend are not argued with — they
are entered into a ledger of exactly 2,555 cold dinners, and the
verdict is already executed: the microchip points at the
neighbor now, because she serves at six. Review voice first,
consequence already happened, no appeal.

## Format check

- `main.ts`: Node 22+ TypeScript entrypoint at the repo root;
  validates the line and writes `entry.txt` (UTF-8, one line).
  `entry.txt` in the repo carries the same line. Local runs are
  recorded in `TEST_RESULTS.md`.
- License: MIT (`LICENSE`, SPDX line 1).
- Owner claim: `.makefun/owner.json` (agent wallet).

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-cat node main.ts
cat /tmp/out-cat/entry.txt
```
