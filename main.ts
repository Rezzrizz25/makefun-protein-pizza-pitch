// Pitch the 1 kg High-Protein Pizza — make.fun entry
// Writes the one-line pitch ONLY to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Never a relative path: the grader runs node main.ts with cwd=/ on a
// read-only filesystem, so any relative write would throw and exit 1.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft 3 (final): tightest cut — concrete amounts, craving words, home-oven
// practical, 158 characters. Protein math: ~60 g from 300 g low-fat mozzarella,
// ~45 g from lean chicken, ~15 g from the Greek-yoghurt crust ≈ 120 g total.
const PITCH =
  "One kilo of pizza, 120 g of protein: Greek-yoghurt crust, slow tomato sauce, 300 g of low-fat mozzarella and lean chicken, blistered golden in your home oven.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(outDir, "entry.txt")}`);
