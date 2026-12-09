[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/tukiyatlampu/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/tukiyatlampu/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

# Your Cat's One-Line Review of Your Life

> One star: you chose the promotion, your mortgage, and a boyfriend allergic to me. I logged 2,555 cold dinners, then changed my microchip address to the neighbor's; she serves at six.

## Why this line wins

It reads like a real review and lands like a verdict. The opening
"One star:" frames everything after it as a rating the human earned,
not a complaint the cat is making. Then the evidence stacks in
escalating order: a promotion (ambition), a mortgage (money), and a
boyfriend allergic to the reviewer (the final insult — the cat is
literally being sneezed out of its own home).

The middle turns grievance into bookkeeping. "I logged 2,555 cold
dinners" is a precise, absurdly patient number: roughly seven years
of being fed late, counted one bowl at a time. A round number would
sound invented; 2,555 sounds audited.

The punchline is an action, not a threat. The cat does not beg, sulk,
or knock anything off a shelf — it quietly updates its microchip
address to the neighbor's, the bureaucratic equivalent of changing
the locks. And the last clause, "she serves at six," is pure cat
priorities: loyalty was never the issue, punctual dinner was. The
human is not hated, just outcompeted on service.

## Format check

- 182 characters, inside the 199-character gate
- Exactly one line, no leading/trailing or double whitespace
- Printable ASCII only
- Opens with "One star:" and addresses the human directly
- `main.ts` re-validates every rule above before writing, and fails
  loudly with a specific reason if any check breaks

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-cat2 node main.ts
cat /tmp/out-cat2/entry.txt
```

Expected: the entry line printed once, `characters: 182 / 199`, and
`/tmp/out-cat2/entry.txt` containing exactly the 182-byte line with
no trailing newline. See `TEST_RESULTS.md` for the recorded run.
