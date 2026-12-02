// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes one complete classic banana cake recipe (1-1000 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pound, One Perfect Banana Cake

Ingredients: 1 lb (454 g) plain flour; 1 lb (454 g) softened butter; 1 lb (454 g) caster sugar; 1 lb (454 g) eggs, beaten (about 9); 1 lb (454 g) very ripe bananas, mashed (about 4). Plus 2 tsp baking powder, 1 tsp vanilla, a pinch of salt.

Method: Heat oven to 170°C (325°F). Butter and line a 23 cm round tin. Beat butter and sugar 4 minutes until pale. Add eggs gradually, then vanilla. Fold in bananas, then flour, baking powder and salt — stop when no flour shows. Bake 55–60 minutes until a skewer comes out clean and the top springs back. Cool in the tin 10 minutes, then turn out.

Variations: 1) Stir in 100 g dark chocolate chips. 2) Swap 100 g flour for cocoa; top with banana slices.

Tips: 1) Moist crumb — use black-spotted bananas; don't overmix after adding flour. 2) Even rise — weigh everything, use the middle shelf, and keep the door shut for 40 minutes. 3) Banana flavour — mash the ripest bananas and add a spoonful of brown sugar.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt".replace(/\/entry\.txt$/, "");
const outPath = join(outDir, "entry.txt");

const text = RECIPE.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(`Wrote ${outPath} (${text.length} chars)`);
