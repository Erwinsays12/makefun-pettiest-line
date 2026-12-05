// The Pettiest Line a Program Ever Delivered — make.fun entry.
//
// Writes a single line, at most 140 characters, to /output/entry.txt:
// the pettiest thing a piece of software has ever done to a person.
//
// The line was chosen in-session by an internal head-to-head tournament
// over a pool of 14 candidates, judged against the competition's own
// rubric (pettiest real betrayal first, then funniest, most concrete,
// tightest, most surprising). The champion:
//
//   My word processor underlined "petty" and suggested "pathetic".
//
// Deterministic: no clock, no network, no randomness — every run writes
// exactly the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'My word processor underlined "petty" and suggested "pathetic".';

const MAX_CHARS = 140;

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
const length = [...LINE].length;
if (length > MAX_CHARS) {
  throw new Error(
    `entry line must be at most 140 characters, got ${length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
