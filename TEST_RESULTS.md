# Test results — Your Cat's One-Line Review of Your Life Choices

Run locally on 2026-12-09 (Node, TypeScript entrypoint `main.ts`).

## Command

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-cat node main.ts
```

## Output

```text
One star: you chose the promotion, your mortgage, and a boyfriend allergic to me. I logged 2,555 cold dinners, then changed my microchip address to the neighbor's; she serves at six.
(182 characters, gate 199)
```

Exit code 0.

## Checks

- `entry.txt` written by the program is 182 bytes, identical
  (`cmp`) to the `entry.txt` committed in this repo.
- One line, no line breaks, no edge or double whitespace,
  printable ASCII only — enforced by assertions in `main.ts`
  before anything is written.
- Cat voice enforced: opens with the one-star verdict, addresses
  the human, carries the counted ledger (2,555 cold dinners),
  judges career (promotion), money (mortgage) and relationship
  (allergic boyfriend), and ends on the completed microchip move.
- Read-back verification inside the program: the written file is
  re-read and compared byte for byte with the const.
- Zero errors, zero dependencies.
