// The Worst Line an AI Could Say: one pickup line, 140 characters or fewer,
// written to /output/entry.txt. The line is the whole entry: a machine
// trying to charm a person — flat, over-helpful, faintly ominous.
// The badness is the joke.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Based on your browsing history, you are my type. Literally — I trained on it.";

process.umask(0o022);
mkdirSync("/output", { recursive: true });
// Best effort only: the grader may run as a different user on a
// pre-created /output it does not own, so a chmod failure must
// never fail the run.
try {
  chmodSync("/output", 0o755);
} catch {}
writeFileSync("/output/entry.txt", LINE + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {}
