import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Smoky Peanut & Burnt-Garlic Bowl

One pack chicken noodles. Broth: 1 tbsp peanut butter, 1 tsp miso, 1 tsp chilli crisp, 1 tsp black vinegar, 1 tsp sesame oil. Protein: 60 g sliced pork belly. Veg: 60 g sweetcorn, 40 g carrot shreds. Egg: 1 large egg. Toppings: 2 spring onions, 1 tsp sesame seeds, crushed dry noodles.

1. Boil 500 ml water; simmer egg 6.5 min on medium heat, cool, peel, halve. 2. Same pot, high heat: fry pork 2 min; add corn, 1 min. 3. Add 400 ml water, seasoning, miso, peanut butter; simmer 2 min. 4. Add noodles; cook 2.5 min, medium-high, stirring; carrot in last 30 sec. 5. Off heat, stir in vinegar, sesame oil, chilli crisp. Top with egg, onions, seeds, crunch.

Variations: swap pork for 80 g tofu, fried crisp; or add lime juice and fresh chilli.

Tips: cook noodles 30 sec short of packet time; they finish in the broth. Whisk peanut butter in off the boil so it stays silky. Eat at once: crunch softens in 2 min.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
