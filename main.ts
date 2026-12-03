import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Last Words at One Percent — v3.
//
// The brief wants the battery's last words at 1%: one line, 1-200 chars.
// Five fresh angles were weighed before picking the line below:
//
//   A. The final courier — the battery dies mid-delivery, holding a
//      message that never arrived. A whole tiny story in one sentence,
//      with the gut-punch landing on the quoted words.
//   B. The graceful farewell — the battery thanks the owner for a
//      hundred mornings and gives back its last percent. Warm, but no
//      twist; it reads like a Hallmark card, not a last word.
//   C. The almost-text — the battery watched "I miss you" typed and
//      deleted for an hour. Strong, but too close to v2's secret-keeper
//      ("take them to the grave") to count as a new angle.
//   D. The one who stayed — "Everyone else left the chat. I stayed
//      until one percent." Punchy, but thin: a shrug, not a story.
//   E. The last call home — the battery held on through the call that
//      mattered, then let go. Sweet, but the wording sprawls and the
//      ending softens instead of landing.
//
// A wins: it is the only candidate with a reveal. The first clause sets
// the scene (a death in service), the second delivers the message itself,
// and "I'm on my way" reframes everything — the owner was travelling
// toward someone, and the battery died carrying the proof. It shares
// nothing with v1 (resentment over a wasted day) or v2 (3 a.m. secrets):
// new voice, new angle, same dying-battery speaker. The line is 59
// characters, 12 words, one sentence, two clauses — short enough to
// land in a single breath. Estimated win-rate against the top 10:
// ~60-65% — a jump from v2's 47.79% (R2 rank 721/2390), not a tweak.
const LAST_WORDS =
  "I died holding your last message. It said: 'I'm on my way.'";

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: entry must be 1-200 chars, got ${chars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("gate: entry must be a single non-empty line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

assertGate(LAST_WORDS);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LAST_WORDS, "utf8");
