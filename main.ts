// The Worst Sentence in a Code Review
// make.fun entry — writes one line, the single worst sentence someone
// could hear in a code review, to /output/entry.txt.
//
// The line is the entry itself: no setup, no explanation. It is a
// reviewer speaking across the desk, naming the concrete thing in
// front of them — the author's test — and telling them the one thing
// that makes all their green checkmarks worthless: the test passes
// precisely because it asserts nothing. Funny through recognition,
// specific about real review work, and a fresh angle (a passing test
// as evidence of failure, not the stock "it doesn't compile").

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your test passes, which is exactly how I know it isn't testing anything.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly here rather than shipping an
// invalid entry if the line is ever edited past the limit.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
