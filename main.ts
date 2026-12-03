import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Office Joke Laugh-Off — the entry writes exactly one original
// office joke, a single line of 1-200 characters, to /output/entry.txt.
const JOKE =
  "The office plant is fake, but it's still the only thing here that gets watered, praised, and promoted.";

function selfCheck(line: string): void {
  if (typeof line !== "string") throw new Error("joke must be a string");
  if (line.length < 1 || line.length > 200) {
    throw new Error(`joke must be 1-200 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) throw new Error("joke must not be only whitespace");
  if (line !== line.trim()) throw new Error("joke must not have leading or trailing whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be exactly one line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
selfCheck(JOKE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
console.log(`Wrote ${JOKE.length}-char joke to ${join(outDir, "entry.txt")}`);
