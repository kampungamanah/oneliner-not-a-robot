import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest "I'm Not a Robot" Proof Wins — a make.fun bounty entry.
// Writes one sentence (at most 25 words) to /output/entry.txt.
// Fully deterministic: no network, no clock, no randomness.
const LINE =
  "I failed the CAPTCHA twice, forgot my password, then remembered it at 2am in the shower with shampoo stinging my eyes.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function main(): void {
  const chars = [...LINE].length;
  const words = LINE.trim().split(/\s+/).length;
  if (chars < 1 || chars > 250 || words > 25 || LINE.trim().length === 0) {
    throw new Error(
      `Entry is ${chars} characters and ${words} words; the gate needs 1-250 characters and at most 25 words.`,
    );
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
