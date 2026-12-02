// main.ts — writes one brutally honest changelog line, the doomscroll
// release note, to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "v9.3.1: Fixed 'just five more minutes' rounding down. It now correctly rounds up to 2 hours 47 minutes and one dead battery.";

// Gate (kit competition.yaml): the entry must be UTF-8 text of 1-160
// characters, a single line, not only white space. The joke is the phone's
// own release-note voice: flat, factual, and unflattering. "Just five more
// minutes" is the lie everyone tells themselves at midnight; the changelog
// treats it as a rounding bug, and the fix makes it worse — the phone used
// to round down to five minutes, and now it honestly reports 2 hours
// 47 minutes of scrolling, with the battery the only thing that died
// on schedule. The funniest phrase comes last, and nothing explains it.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 160 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
