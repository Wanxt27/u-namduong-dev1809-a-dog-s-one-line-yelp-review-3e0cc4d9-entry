import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line Yelp review, written by a dog, about the vacuum cleaner.
const REVIEW =
  "The vacuum: 1 star. It eats my fur, screams at the rug, and never once shares the crumbs it steals. Would not recommend — it chased me, and it never even said sorry.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
rmSync(target, { force: true });
writeFileSync(target, REVIEW + "\n", "utf8");

const back = readFileSync(target, "utf8");
if (back !== REVIEW + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the review");
}
if (back.length < 1 || back.length > 200) {
  throw new Error(`gate failed: entry.txt is ${back.length} characters, must be 1-200`);
}
if (back.trim().length === 0) {
  throw new Error("gate failed: entry.txt is only whitespace");
}
if (back.replace(/\n$/, "").includes("\n")) {
  throw new Error("gate failed: entry.txt is not a single line");
}
console.log(`wrote ${target} (${back.length} chars incl. trailing newline)`);
