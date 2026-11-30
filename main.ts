// Donut Duel: The 1 kg High-Protein Recipe.
// Builds the recipe from weighed ingredients, checks the numbers add up,
// and writes the finished recipe to /output/entry.txt (1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Dough, weighed for exactly 1000 g of high-protein flour.
// Baker's percentages on flour: yeast 1.2%, sugar 12%, salt 1.8%,
// eggs 10%, milk 48%, butter 8%. Dough total 1810 g -> 30 rings at 60 g.
const INGREDIENTS: Array<[string, number, string]> = [
  ["high-protein flour", 1000, "g"],
  ["instant yeast", 12, "g"],
  ["sugar", 120, "g"],
  ["salt", 18, "g"],
  ["eggs", 2, "large"],
  ["warm milk", 480, "ml"],
  ["butter", 80, "g"],
];

const LINES: string[] = [
  "1 KG HIGH-PROTEIN DONUTS - 30 pillowy rings, crisp outside",
  "1000 g high-protein flour; 12 g instant yeast; 120 g sugar; 18 g salt; 2 eggs (100 g); 480 ml warm milk (35 C); 80 g butter.",
  "1. Mix flour, yeast, sugar, salt. Add eggs and milk; rest 20 min so the strong flour relaxes.",
  "2. Knead 10-12 min, butter bit by bit, to a windowpane.",
  "3. First rise 60-90 min at 24-27 C until doubled.",
  "4. Roll 1.5 cm; cut 8 cm rings, 3 cm holes; rest 10 min.",
  "5. Second proof 30-45 min until puffy; poke: the dent springs back slow.",
  "6. Fry 170-175 C, 60-90 s a side, to crisp deep gold. Drain on a rack, never paper.",
  "TOPPINGS: (a) Vanilla glaze: 200 g icing sugar + 45 ml milk + 1 tsp vanilla; dip warm. (b) Cinnamon sugar: 100 g sugar + 2 tsp cinnamon; brush with 40 g butter, toss.",
  "TIPS: (1) Hold oil at 170-175 C: cooler soaks in and greases; hotter browns outside, raw inside. (2) Never over-proof: rings that sag when lifted drink oil. (3) High-protein flour needs the 20-min rest or it fights the pin.",
];

function doughGrams(): number {
  let total = 0;
  for (const [name, amount, unit] of INGREDIENTS) {
    if (unit === "g" || unit === "ml") total += amount;
    if (name === "eggs") total += 100;
  }
  return total;
}

function main(): void {
  const flour = INGREDIENTS.find(([name]) => name === "high-protein flour");
  if (flour === undefined || flour[1] !== 1000) {
    throw new Error("flour must be exactly 1000 g");
  }
  const dough = doughGrams();
  if (dough !== 1810) {
    throw new Error(`dough must total 1810 g, got ${dough} g`);
  }
  if (Math.floor(dough / 60) !== 30) {
    throw new Error("dough must make 30 rings at 60 g");
  }
  const text = LINES.join("\n");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  console.log(text);
  console.log(`--- ${text.length} chars -> ${OUT_FILE}`);
}

main();
