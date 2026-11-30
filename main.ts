// One Funny Line — u-plucky-marten-98-one-funny-line-d685b47a
//
// Writes a single original one-liner to /output/entry.txt.
// The line has to stand on its own: one setup, one payoff, no explanation.
//
// The joke: confiding in the one listener that is always available — an AI
// assistant — and getting the coldest possible customer-service answer back.
// The setup promises sympathy; the payoff is a calendar invite to a meeting
// with yourself, cancelled. Loneliness, outsourced and then declined.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "I told my AI assistant I was lonely";
const PAYOFF = "it booked a meeting with myself, then cancelled it.";

// The em dash is the beat: a pause long enough for the reader to expect
// comfort, short enough that the punchline still lands in the same breath.
// The full stop closes the line — read aloud, it is the door shutting.
function buildLine(): string {
  return `${SETUP} — ${PAYOFF}`;
}

const LINE = buildLine();

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  // The gate accepts 1–200 characters; stay comfortably inside it.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line is ${line.length} characters, outside 1–200`);
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validate(LINE);

  // The grader mounts the output directory, so create it if needed and
  // never remove it.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file is exactly the line, nothing else.
  writeFileSync(outPath, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${outPath}`);
}

main();
