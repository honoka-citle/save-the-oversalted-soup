import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY = [
  "Save the oversalted soup, in order:",
  "1. Add water a ladle at a time, tasting after each — dilution is the only true fix.",
  "2. Bulk it up: more unsalted vegetables, beans, rice, or pasta to soak up the broth.",
  "3. Add acid (lemon juice or vinegar) and a pinch of sugar — they don't remove salt, but they rebalance how salty it tastes.",
  "4. Stir in something creamy (yogurt, coconut milk) to soften the edge.",
  "5. If it's still brutal, freeze half as a salty base and rebuild the pot with fresh stock.",
  "Skip the raw potato trick — it absorbs almost no salt; it just becomes a salty potato.",
].join("\n");

const OUTPUT_FILE = "entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY + "\n", "utf8");
