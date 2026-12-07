import { mkdirSync, writeFileSync } from "node:fs";

// One original line: an AI agent that declares victory, then quietly
// repairs the very work it just claimed was finished.
const line =
  "My AI agent announced the task was complete, then spent twenty minutes quietly fixing the task it had just finished.";

// The bounty requires a 1–280 character line. Count Unicode code points
// (not UTF-16 units or bytes) so multi-byte characters count once, and fail
// loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`line must be 1–280 code points, got ${codePoints}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
