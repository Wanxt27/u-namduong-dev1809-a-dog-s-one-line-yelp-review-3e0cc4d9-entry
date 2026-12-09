import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, built from its three beats: the rating, the grievances,
// and the punchline that re-reads the chase as a manners complaint.
const SUBJECT = "The vacuum";
const RATING = "1 star";
const GRIEVANCES =
  "It eats my fur, screams at the rug, and never once shares the crumbs it steals.";
const PUNCHLINE =
  "Would not recommend — it chased me, and it never even said sorry.";

function buildReview(): string {
  return `${SUBJECT}: ${RATING}. ${GRIEVANCES} ${PUNCHLINE}`;
}

// Every gate the scorer applies, checked here first so a bad write
// fails loudly instead of shipping a 0.
function checkEntry(text: string): string[] {
  const failures: string[] = [];
  if (text.length < 1 || text.length > 200) {
    failures.push(`length ${text.length} outside 1-200`);
  }
  if (text.trim().length === 0) {
    failures.push("only whitespace");
  }
  const lines = text.replace(/\n$/, "").split("\n");
  if (lines.length !== 1) {
    failures.push(`not a single line (${lines.length} lines)`);
  }
  return failures;
}

function main(): void {
  const review = buildReview();
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, review + "\n", "utf8");

  const back = readFileSync(target, "utf8");
  if (back !== review + "\n") {
    throw new Error("read-back mismatch: entry.txt does not match the review");
  }
  const failures = checkEntry(back);
  if (failures.length > 0) {
    throw new Error(`gate failed: ${failures.join("; ")}`);
  }
  console.log(`wrote ${target} (${back.length} chars incl. trailing newline)`);
}

main();
