// The Seriously Upgraded Fried Rice Recipe — entry program.
// Writes the winning recipe text to entry.txt in the harness output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The upgrade: Balinese sambal matah folded through off-heat, so the
// grains stay separate and dry while the flavour turns bright and hot.
const recipeText = [
  "Sambal-Matah Fried Rice. Serves 2, from 3 cups cold cooked rice.",
  "Sauce: 2 tsp kecap manis, 1 Tbsp soy, 1 tsp fish sauce, 1/2 tsp sugar.",
  "Protein: 150g prawns peeled. Veg/egg: 100g long beans 1cm, 2 eggs.",
  "Aromatics: sambal matah - 4 shallots sliced, 2 lemongrass whites sliced fine, 5 bird chillies sliced, 3 lime leaves shredded, juice 1 lime, 3 Tbsp coconut oil heated till shimmering poured over. Plus 2 garlic minced.",
  "Steps: 1) Mix sambal, pour hot oil, rest. 2) High heat oil 1 Tbsp: prawns 90 sec, set aside. 3) Eggs scramble 20 sec, set aside. 4) Garlic 10 sec, beans 1 min, rice 3 cups cold, press flat 60 sec, toss 2 min. 5) Sauce on pan edge 30 sec; return prawns/egg. 6) Off heat fold in half sambal matah; rest on top.",
  "Variations: grilled chicken+extra lime; tofu+tempeh crumble.",
  "Tips: 1) Day-old rice only. 2) Cook in one layer, no stirring first minute, for smoky crust. 3) Sambal goes on off-heat so grains stay dry and separate.",
].join(" ");

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), recipeText + "\n", "utf8");
