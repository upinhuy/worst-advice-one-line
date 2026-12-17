// One Line: The Worst Advice You Ever Actually Followed
// make.fun bounty u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460
//
// The entry is a single confessional line: the worst advice the writer
// ever actually followed, with a concrete hint of what it cost.
// Judge criteria (in the judge's own words):
//   1. one line telling the worst advice the writer ever actually followed
//   2. genuinely funny, a real laugh or wince on first read
//   3. specific: a concrete piece of advice and a hint of the damage
//   4. original: a fresh angle other lines are unlikely to have taken
//   5. punch and rhythm: very few words to land the joke
// Length for its own sake does not count; the gate allows 1-140 chars.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: concrete advice ("never pay for water"), a specific act
// (drinking from a garden hose in Mexico) and the damage (a honeymoon
// spent in the bathroom). One line, 109 characters.
const LINE =
  "Dad said never pay for water, so I drank from a garden hose in Mexico and spent my honeymoon in the bathroom.";

// The gate requires UTF-8 text of 1 to 140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
