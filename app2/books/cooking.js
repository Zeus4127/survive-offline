/* Cooking: the recipe collection (recipes.html) plus how to cook for a crowd and kitchen basics. Own words. */
Book.add({
  id: 'cooking', title: 'Recipes and cooking for a crowd', icon: '🍳', sub: 'Recipes',
  tile: 'About 500 recipes, simple to complex, scaled for 2 people or 200: open the recipe finder.',
  intro: '<a class="btn" href="recipes.html">Open the recipe finder</a> About 500 compact recipes: Australian, British, French, Italian, German, Mediterranean, South African, Scandinavian and Russian, South American, a few Japanese and Korean, plus "ways to cook what you have" for every common food. Filter by type and level, and set how many people to scale every amount.',
  chapters: [
    { id: 'crowd', icon: '👥', t: 'Quantities per person for a crowd', k: 'crowd quantities per person catering big group how much food',
      body: '<table><tr><th>Food</th><th>Per adult, per meal</th><th>For 50 people</th></tr>' +
        '<tr><td>Meat on the bone</td><td>250-300 g</td><td>13-15 kg</td></tr>' +
        '<tr><td>Boneless meat, mince, sausages</td><td>150-200 g (2 sausages)</td><td>8-10 kg (100 sausages)</td></tr>' +
        '<tr><td>Fish fillets</td><td>150-180 g</td><td>8-9 kg</td></tr>' +
        '<tr><td>Rice (dry)</td><td>75 g</td><td>4 kg</td></tr><tr><td>Pasta (dry)</td><td>100 g</td><td>5 kg</td></tr>' +
        '<tr><td>Potatoes</td><td>250 g</td><td>12-13 kg</td></tr><tr><td>Other vegetables</td><td>150 g</td><td>8 kg</td></tr>' +
        '<tr><td>Bread</td><td>2 slices or 1 roll</td><td>5 loaves or 50 rolls</td></tr><tr><td>Soup</td><td>350 mL</td><td>18 L</td></tr>' +
        '<tr><td>Porridge oats</td><td>80 g</td><td>4 kg</td></tr><tr><td>Tea or coffee</td><td>2 cups</td><td>about 25 L water</td></tr>' +
        '<tr><td>Drinking water (hot day)</td><td>3-5 L a day</td><td>150-250 L a day</td></tr></table>' +
        '<p>Hard workers, teenagers and cold weather: add a third. Children under 12: about half.</p>' },
    { id: 'bigkitchen', icon: '🍲', t: 'Running a big kitchen safely', k: 'camp kitchen hygiene big pots crowd food safety',
      body: '<ul><li><b>Hands:</b> a hand-wash station with soap at the kitchen entrance. Gloves for ready-to-eat food.</li>' +
        '<li><b>Raw and cooked apart:</b> separate boards, knives and eskies.</li>' +
        '<li><b>Hot above 60 °C, cold below 5 °C.</b> Big pots of stew cool slowly: split into shallow trays to cool, or keep hot.</li>' +
        '<li><b>Cook meat through</b> (thermometer: 75 °C chicken and mince).</li>' +
        '<li><b>Sick cooks stay out</b> for 48 hours after gastro stops.</li>' +
        '<li><b>Several 20 L pots</b> are easier and safer than one huge pot: they heat evenly and you can lift them.</li>' +
        '<li><b>Water:</b> treat all water used for drinks and washing up (see Water).</li>' +
        '<li><b>Rubbish and scraps:</b> covered bins, away from the kitchen; feed safe scraps to chickens (no meat for pigs).</li></ul>' },
    { id: 'menu', icon: '📅', t: 'A week of meals from stores', k: 'menu plan week meals stores rotation',
      body: '<table><tr><th>Day</th><th>Breakfast</th><th>Dinner</th></tr>' +
        '<tr><td>1</td><td>Porridge</td><td>Spaghetti bolognese</td></tr><tr><td>2</td><td>Pancakes</td><td>Lentils with bacon, bread</td></tr>' +
        '<tr><td>3</td><td>Eggs and fried bread</td><td>Spanish rice</td></tr><tr><td>4</td><td>Porridge</td><td>Fish cakes, coleslaw</td></tr>' +
        '<tr><td>5</td><td>Muesli</td><td>Beef and vegetable stew with dumplings</td></tr><tr><td>6</td><td>Damper and syrup</td><td>Minestrone, bread</td></tr>' +
        '<tr><td>7</td><td>Cooked breakfast</td><td>Roast and vegetables, leftovers into a pie for day 8</td></tr></table>' +
        '<p>Every recipe is in the <a href="recipes.html">recipe finder</a>.</p>' },
    { id: 'conversions', icon: '⚖️', t: 'Measures, temperatures and substitutes', k: 'measures conversions oven temperature substitute egg buttermilk self raising',
      body: '<ul><li>1 cup = 250 mL. 1 tablespoon (Australia) = 20 mL. 1 teaspoon = 5 mL.</li>' +
        '<li>Flour 1 cup ≈ 150 g. Sugar 1 cup ≈ 220 g. Rice 1 cup ≈ 200 g. Butter 1 tbsp ≈ 20 g.</li>' +
        '<li>Oven: slow 150 °C, moderate 180 °C, hot 200-220 °C. A camp oven with coals top and bottom is roughly moderate.</li>' +
        '<li><b>Self-raising flour:</b> 1 cup plain flour + 2 tsp baking powder.</li>' +
        '<li><b>Buttermilk:</b> 1 cup milk + 1 tbsp vinegar or lemon juice, stand 5 min.</li>' +
        '<li><b>No egg (baking):</b> 1 tbsp ground flax or chia + 3 tbsp water, or 1/4 cup mashed banana.</li>' +
        '<li><b>Baking powder:</b> 1/4 tsp bicarb + 1/2 tsp cream of tartar = 1 tsp.</li>' +
        '<li><b>Milk:</b> 1/4 cup milk powder + 1 cup water.</li></ul>' }
  ]
});
