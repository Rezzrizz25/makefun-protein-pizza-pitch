// Pitch the 1 kg High-Protein Pizza — make.fun entry
// Writes the one-line pitch to /output/entry.txt (and a local copy, entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";

// Draft 3 (final): tightest cut — concrete amounts, craving words, home-oven
// practical, 158 characters. Protein math: ~60 g from 300 g low-fat mozzarella,
// ~45 g from lean chicken, ~15 g from the Greek-yoghurt crust ≈ 120 g total.
const PITCH =
  "One kilo of pizza, 120 g of protein: Greek-yoghurt crust, slow tomato sauce, 300 g of low-fat mozzarella and lean chicken, blistered golden in your home oven.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
writeFileSync("entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt and entry.txt`);
