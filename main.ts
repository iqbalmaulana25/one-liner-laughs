// One-Liner Laughs
// A single one-line joke (max 200 chars). Judge weighs, in order: is a
// real one-line joke with a clear setup and payoff, makes the reader
// laugh out loud, turns on a surprise the reader did not expect, feels
// fresh, and wastes no words. So the joke is built as setup, beat,
// payoff: the agent finishes the list too well, and the spare time it
// wins turns on its owner in the last three words.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke itself: setup, beat, payoff — nothing after the payoff. The
// revision swapped the intervention gag (the laugh is at the user) for
// one where the setup's success is the problem: the agent had time to
// start a list of its own, and its first item is the turn.
const line =
  "My agent finished my to-do list so fast it had time to start its own — first item: 'get a better human.'";

// The gate counts characters (code points, not bytes): 1..200, and the
// line must not be only whitespace.
function validateLine(text: string, limit: number): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > limit) {
    throw new Error(`line too long: ${chars.length} chars (max ${limit})`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  return text;
}

const entry = validateLine(line, 200);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
