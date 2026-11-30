// The One-Liner Room: Funniest Programmer Joke.
// One original line about renaming a variable. The laugh lands on the
// last word: "load-bearing" — a word nobody expects to hear about a variable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I renamed one variable and the whole app fell over — turns out it was load-bearing.";

function validateJoke(text: string): string {
  const line = text.trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`joke must be 1-140 characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("joke must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("joke must be a single line");
  }
  return line;
}

const joke = validateJoke(JOKE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
console.log(`[${joke.length} chars] ${joke}`);
