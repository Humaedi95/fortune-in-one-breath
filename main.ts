import { mkdirSync, writeFileSync } from "node:fs";

// One fortune, one breath: a single sentence for a life lived in 2026.
// Chosen for its turn of phrase — speed answered not with speed, but with
// a pause that restores choice. Generous counsel, no scolding: the bravest
// thing is not to keep up, it is to stop long enough to decide for yourself.
const FORTUNE =
  "When the world moves too fast, the bravest thing you can do is pause and choose.";

// Guard the sealed gate: one sentence, 1-80 characters, UTF-8.
if (FORTUNE.length < 1 || FORTUNE.length > 80) {
  throw new Error(`Fortune must be 1-80 characters, got ${FORTUNE.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
