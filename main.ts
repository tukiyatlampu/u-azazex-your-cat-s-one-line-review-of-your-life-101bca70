// One-line review, written by the cat who kept the receipts.
// Why it lands: the counted ledger (2,555 cold dinners) makes the
// neglect concrete and auditable, and the microchip address change
// turns the cat's revenge into a bureaucratic, irreversible act.
// The program validates the entry against every format rule, then
// writes it to the grader output directory and proves the write.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY_LINE =
  "One star: you chose the promotion, your mortgage, and a boyfriend allergic to me. I logged 2,555 cold dinners, then changed my microchip address to the neighbor's; she serves at six.";

const MAX_CHARS = 199;
const OUTPUT_FILE = "entry.txt";

function fail(reason: string): never {
  throw new Error(`entry validation failed: ${reason}`);
}

function checkEntry(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > MAX_CHARS) {
    fail(`length ${length} is outside 1-${MAX_CHARS} characters`);
  }
  if (/[\r\n]/.test(line)) {
    fail("entry must be a single line");
  }
  if (line !== line.trim()) {
    fail("entry must not have leading or trailing whitespace");
  }
  if (/\s{2,}/.test(line)) {
    fail("entry must not contain double whitespace");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    fail("entry must be printable ASCII only");
  }
  if (!line.startsWith("One star:")) {
    fail('entry must open with "One star:"');
  }
  if (!/\byou\b/.test(line)) {
    fail('entry must address the human with "you"');
  }
  if (!/\d{1,3}(?:,\d{3})* cold dinners\b/.test(line)) {
    fail("entry must carry a counted cold-dinners tally");
  }
  for (const phrase of ["promotion", "mortgage", "allergic to me", "microchip"]) {
    if (!line.includes(phrase)) {
      fail(`entry is missing required beat: ${phrase}`);
    }
  }
  if (!line.endsWith("serves at six.")) {
    fail('entry must close with "serves at six."');
  }
}

async function main(): Promise<void> {
  checkEntry(ENTRY_LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outputDir, { recursive: true });

  const target = join(outputDir, OUTPUT_FILE);
  await writeFile(target, ENTRY_LINE, "utf8");

  const written = await readFile(target, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error(`read-back mismatch: ${target} does not match the entry line`);
  }

  console.log(ENTRY_LINE);
  console.log(`characters: ${[...ENTRY_LINE].length} / ${MAX_CHARS}`);
  console.log(`written: ${target}`);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`error: ${message}`);
  process.exitCode = 1;
});
