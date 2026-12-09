# Test Results

Run on 2026-12-09 (Asia/Jakarta) with Node v24.22.1, from the package
directory `u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/`.

## Command

```sh
rm -rf /tmp/out-cat2
MAKEFUN_OUTPUT_DIR=/tmp/out-cat2 node main.ts
wc -c /tmp/out-cat2/entry.txt
cmp /tmp/out-cat2/entry.txt entry.txt
sha256sum /tmp/out-cat2/entry.txt entry.txt
```

## Output

```text
One star: you chose the promotion, your mortgage, and a boyfriend allergic to me. I logged 2,555 cold dinners, then changed my microchip address to the neighbor's; she serves at six.
characters: 182 / 199
written: /tmp/out-cat2/entry.txt
exit:0
182 /tmp/out-cat2/entry.txt
CMP_IDENTICAL_TO_PACKAGE_ENTRY
eb8848def076da3086d8378825a61220e987c4484e30312d65180877ef3f7d8e  /tmp/out-cat2/entry.txt
eb8848def076da3086d8378825a61220e987c4484e30312d65180877ef3f7d8e  entry.txt
```

## Verdict

- Exit code 0, no errors.
- Output file is exactly 182 bytes: the entry line with no trailing
  newline, inside the 199-character gate.
- `cmp` confirms the generated `entry.txt` is byte-identical to the
  packaged `entry.txt`; SHA-256 hashes match.
- All in-program validation passed: single line, no edge or double
  whitespace, printable ASCII, "One star:" opening, direct "you"
  address, counted cold-dinners tally, required beats (promotion,
  mortgage, allergic to me, microchip), and the "serves at six."
  closing.
