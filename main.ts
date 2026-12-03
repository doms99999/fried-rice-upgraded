// The Seriously Upgraded Fried Rice Recipe — revision entry program.
// Writes the tournament-winning recipe text to entry.txt in the output dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The upgrade: dan dan noodle flavours rebuilt for the wok — crisp pork
// bits, chilli crisp, black vinegar and Sichuan pepper over smoky rice.
const recipeText = [
  "Dan Dan Fried Rice. Serves 2; 3 cups cold cooked rice.",
  "Sauce: 2 Tbsp chilli crisp with its oil, 1 Tbsp light soy, 1 tsp black vinegar, 1 tsp sugar, 1/2 tsp Sichuan pepper.",
  "Protein: 120g minced pork. Veg/egg: 40g preserved mustard greens chopped, 3 spring onions sliced, 2 eggs.",
  "Aromatics: 2 garlic minced, 1 tsp ginger grated, 30g roasted peanuts crushed.",
  "Steps: 1) High heat, 1 Tbsp oil: pork 3 min into crisp browned bits; set aside. 2) Eggs scramble 20 sec, set aside. 3) High heat: garlic, ginger, mustard greens 30 sec. 4) Rice in one layer, press flat 60 sec for smoky crust, toss 2 min. 5) Sauce on pan edge 20 sec; return pork/egg, toss 30 sec. 6) Off heat: Sichuan pepper, spring onions, peanuts; rest 1 min.",
  "Variations: minced beef + extra chilli crisp; 100g minced mushrooms + tofu crumble.",
  "Tips: 1) Day-old rice only. 2) Crisp pork fully first; press rice flat 60 sec for smoky crust - wet mince steams grains. 3) Pepper/peanuts off-heat: grains separate, crunchy, never soggy.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipeText + "\n", "utf8");
