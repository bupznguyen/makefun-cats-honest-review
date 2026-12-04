// makefun-cats-honest-review — "One Line Only: Your Cat's Honest Review of You"
// A tiny deterministic Node program: it writes one honest cat review to
// /output/entry.txt. The sealed gate accepts UTF-8 text of 1-120 characters,
// not only white space; the pairwise judge then compares it against other
// entries on whether it really sounds like a cat reviewing its human, how
// hard the twist lands, whether one concrete feline detail does the work,
// how tight the single line is, and how fresh it is past the usual can
// opener and empty bowl jokes.
//
// The review: "Warm laptop, slow food service, and he calls my 3am zoomies
// a problem — sir, that is the rent."
// The line reads like a service review written by the cat: two honest
// verdicts up front (warm laptop, slow food service), then the twist — the
// human complains about the 3am zoomies, but the cat treats them as rent
// paid for the bed, the warmth and the food. One concrete detail (the 3am
// zoomies) does the work, the setup folds into the punchline, and it needs
// no explanation to land.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Warm laptop, slow food service, and he calls my 3am zoomies a problem \u2014 sir, that is the rent.";

function main(): void {
  // Gate guard, checked before anything is written: one line, 1-120 chars,
  // not only whitespace.
  if (REVIEW.length < 1 || REVIEW.length > 120) {
    throw new Error(`review is ${REVIEW.length} characters, gate allows 1-120`);
  }
  if (!REVIEW.trim()) throw new Error("review is only whitespace");
  if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
    throw new Error("review must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, REVIEW, "utf8");
  chmodSync(file, 0o644);
  // Read-back guard: prove the file on disk is exactly the review we meant
  // to send, still valid UTF-8 and inside the 1-120 character gate. If the
  // write was truncated or mangled, fail loudly instead of shipping a bad
  // entry.
  const back = readFileSync(file, "utf8");
  if (back !== REVIEW) throw new Error("read-back mismatch: entry.txt differs from REVIEW");
  if (back.length < 1 || back.length > 120) {
    throw new Error(`entry.txt is ${back.length} characters, gate allows 1-120`);
  }
  console.log(`wrote ${file} (${REVIEW.length} chars)`);
}

main();
