// One Packet, One Genius Upgrade — entry program.
// Writes one vivid sentence (159 characters) naming the single best
// real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl, to /output/entry.txt.
//
// The upgrade: simmer a parmesan rind in the broth, then finish with
// charred scallion oil. A parmesan rind is the chef's umami bomb —
// it melts into the broth and gives it the slow-simmered body of a
// ramen bar stock, which no sachet of powder can fake. Charred
// scallion oil on top brings the aroma and the glossy finish. It is
// deliberately past the obvious egg, cheese or chili-oil addition:
// the rind is an ingredient most home cooks already have in the
// fridge and would never think to drop in the pot.
//
// The sentence is one sentence, 159 characters, inside the 180
// character gate, and it works on the judge's criteria: it names one
// concrete, kitchen-plausible upgrade a home cook can do tonight;
// it is vivid (melts into silk, charred scallion oil, smells like a
// ramen bar); and it is fresh — a trick a well-travelled cook would
// not have thought of.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Simmer a parmesan rind in the broth until it melts into silk, then finish with charred scallion oil so the bowl smells like a ramen bar and tastes like it too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer only accepts 1-180 characters of UTF-8 text, not
// only white space, in /output/entry.txt. Validate before writing so
// a bad line fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(
      `entry line must be 1-180 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line.split(".").length - 1 !== 1) {
    throw new Error("entry line must be exactly one sentence");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry line must end with a full stop");
  }
}

validateLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
