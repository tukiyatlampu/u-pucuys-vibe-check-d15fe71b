// Vibe Check — entrypoint.
//
// Writes exactly one line to entry.txt; that file is all the judge
// reads. The line names the vibe in two words up front (criterion 1),
// then proves it with a dependency only this codebase would have:
// six services requiring a blank file whose deletion stops billing
// (criterion 2). The laugh is recognition — a file containing
// nothing, collecting rent like a landlord (criteria 3-4) — and it
// sidesteps the stock spaghetti / legacy / TODO lines (criterion 5).

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One sentence, one line, 108 characters. The period in
// "empty.php" is part of the filename, not a sentence break.
const LINE =
  "Feudal codebase: six services require empty.php; deleting the blank file stops billing, so it collects rent.";

// Gate from competition.yaml: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only whitespace. The brief adds a single
// sentence with no padding, so validate all of it before writing.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`Line must be 1-199 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line !== line.trim() || line.trim().length === 0) {
    throw new Error("Line must not be blank or padded with whitespace.");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("Line must not contain control characters.");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("Line must not contain double spaces or tabs.");
  }
  // One sentence: a single terminal period, and no ". " break. A
  // period inside a filename ("empty.php") is not a sentence break,
  // so count breaks rather than raw periods.
  if (!line.endsWith(".") || line.includes(". ")) {
    throw new Error("Line must be exactly one sentence.");
  }
  // Criterion 1 is a hard gate in practice: the vibe must be named,
  // and criterion 2 wants a concrete mechanism, not a mood. The
  // label before the colon names the vibe; the rest must carry a
  // named file or function as the specific evidence.
  if (!line.includes(" codebase:")) {
    throw new Error("Line must name the codebase vibe explicitly.");
  }
  if (!/[A-Za-z0-9_]+\.[a-z]{2,4}\b/.test(line)) {
    throw new Error("Line must name a concrete file.");
  }
}

checkLine(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so chmod 0644 must happen before the rename — a
// 0600 temp file would be unreadable to it.
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
