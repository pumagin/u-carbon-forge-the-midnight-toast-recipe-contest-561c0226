import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Campfire Toast: one slice of bread, four pantry ingredients.
// Butter, dark chocolate, marshmallow, flaky sea salt.
const RECIPE = `Midnight Campfire Toast

One thick slice of white bread, butter, two squares of dark chocolate, one marshmallow, a pinch of flaky sea salt.

Toast the bread until deep golden and crisp at the edges. Butter it generously while it's still hot, so the butter melts right into the crumb. Lay the chocolate on top and wait ten seconds — it softens into a glossy, melty pool. Microwave the marshmallow for 8 seconds until it puffs up, then squish it over the chocolate. Finish with the salt. Eat immediately, while the chocolate runs and the marshmallow pulls into long, gooey strings.`;

// The grader mounts /output as a volume; never remove the directory itself.
// Only clear its children, one by one.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only whitespace. Fail loudly here instead of shipping an invalid entry.
const text = RECIPE + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 600 || text.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${chars} chars`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// Read it back and verify what actually landed on disk.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== text) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")} (verified)`);
