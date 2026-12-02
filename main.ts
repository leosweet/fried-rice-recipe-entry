// The Seriously Upgraded Fried Rice Recipe.
// Writes one complete fried rice recipe to /output/entry.txt.
// Deterministic: no randomness, no clock, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Seriously Upgraded Fried Rice (serves 2)

Use 3 cups day-old jasmine rice, chilled and crumbled.

SAUCE: 1.5 tbsp soy sauce, 1 tbsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
PROTEIN & VEG: 150 g shrimp (or chicken), 2 eggs, 1 cup peas, carrot and corn, 3 spring onions, 2 garlic cloves, 1 tsp ginger.

1. Heat a wok on high 1 minute, add 1 tbsp oil. Scramble the eggs 30 seconds, remove.
2. Sear the shrimp 2 minutes until pink, remove. Fry garlic and ginger 20 seconds.
3. Add the rice, press flat, fry on high 3 minutes until the grains jump.
4. Pour sauce around the wok edge, toss 1 minute. Return eggs and shrimp, add veg, toss 1 minute.
5. Off the heat, fold in spring onions.

VARIATIONS: Pineapple-cashew: add 1/2 cup pineapple and 1/4 cup cashews. Kimchi-cheese: swap the veg for 1/2 cup kimchi, top with 30 g cheese.

TIPS: Cold rice stays separate. A screaming-hot wok gives smoky wok hei. Add sauce in stages, never all at once, so the rice never turns soggy.
`;

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, RECIPE, "utf8");
