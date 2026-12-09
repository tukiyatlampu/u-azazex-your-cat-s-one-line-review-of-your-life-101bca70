// Your Cat's One-Line Review of Your Life Choices — program/v1.
//
// The cat reviews like a tenant who kept receipts: your career,
// your mortgage and your allergic boyfriend are entered into its
// ledger as 2,555 cold dinners, and the verdict is not a complaint
// but a completed move — the microchip already points at the
// neighbor, who serves at six.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: you chose the promotion, your mortgage, and a boyfriend allergic to me. I logged 2,555 cold dinners, then changed my microchip address to the neighbor's; she serves at six.";

const GATE_MAX = 199;

function fail(why: string): never {
  throw new Error("review refused: " + why);
}

const checks: Array<[boolean, string]> = [
  [REVIEW.length >= 1, "review is empty"],
  [
    REVIEW.length <= GATE_MAX,
    `review is ${REVIEW.length} chars, gate allows ${GATE_MAX}`,
  ],
  [!/[\r\n]/.test(REVIEW), "review must stay on one line"],
  [REVIEW.trim() === REVIEW, "edge whitespace is not allowed"],
  [!REVIEW.includes("  "), "double spaces are not allowed"],
  [/^[\x20-\x7e]+$/.test(REVIEW), "printable ASCII only"],
  // Cat voice first: a star verdict up front, the human addressed
  // in second person, and a counted private ledger.
  [REVIEW.startsWith("One star:"), "must open with the star verdict"],
  [/\byou\b/.test(REVIEW), "must address the human"],
  [/\d,\d{3} cold dinners/.test(REVIEW), "needs the counted dinner ledger"],
  // Life choices judged on feline terms: career, money,
  // relationship — then the irreversible act back.
  [REVIEW.includes("promotion"), "career must be judged"],
  [REVIEW.includes("mortgage"), "money must be judged"],
  [REVIEW.includes("allergic to me"), "relationship must be judged"],
  [REVIEW.includes("microchip"), "the cat must already have acted"],
  [REVIEW.endsWith("serves at six."), "must end on the better dinner service"],
];

for (const [ok, why] of checks) {
  if (!ok) fail(why);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, REVIEW, "utf8");

if (readFileSync(outFile, "utf8") !== REVIEW) {
  fail("entry.txt did not read back as the review that was written");
}

console.log(REVIEW);
console.log(`(${REVIEW.length} characters, gate ${GATE_MAX})`);
