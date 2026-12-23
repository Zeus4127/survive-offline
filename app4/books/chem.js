Book.add({ id: 'chem', title: 'Chemistry basics', icon: '⚗️', sub: 'Knowledge', tile: 'Safe kitchen and shed chemistry',
  intro: 'Everyday chemistry: what acids and bases do, why some cleaners must never be mixed, how fire and rust work, and how to store chemicals so nobody gets hurt. Everything here is safe household-level chemistry. This app never covers making explosives, weapons or drugs.',
  chapters: [
  { id: 'atoms', icon: '⚛️', t: 'Atoms, elements and reactions in one page', k: 'atom element molecule compound reaction',
    body: '<ul><li>Everything is made of about 90 natural <b>elements</b> (oxygen, carbon, iron, sodium...). An atom is the smallest bit of one element.</li>' +
    '<li>Atoms join into <b>molecules</b>. Water is two hydrogen atoms and one oxygen (H₂O). Table salt is sodium and chlorine (NaCl).</li>' +
    '<li>A <b>chemical reaction</b> rearranges atoms into new things. Signs one is happening: heat or cold, fizzing, a colour change, a smell, a solid appearing.</li>' +
    '<li>Nothing disappears. Burnt wood turns into gases, water vapour and ash. The weight is all still there, just in the air.</li>' +
    '<li>Reactions go faster when things are hotter, more finely ground, or more concentrated. That is why flour dust can burn fast and why a hot wash cleans better.</li></ul>' },
  { id: 'ph', icon: '🍋', t: 'Acids, bases and pH', k: 'acid base alkali ph vinegar bicarb caustic lye neutral litmus cabbage',
    body: '<p>The pH scale runs from 0 (strong acid) through 7 (neutral, like pure water) to 14 (strong base, also called alkali).</p><table>' +
    '<tr><th>pH</th><th>Examples</th></tr><tr><td>2</td><td>Lemon juice, vinegar is about 2.5</td></tr><tr><td>5</td><td>Black coffee, rainwater is about 5.6</td></tr><tr><td>7</td><td>Pure water</td></tr><tr><td>8–9</td><td>Bicarb soda in water, sea water</td></tr><tr><td>10–11</td><td>Soap, washing soda</td></tr><tr><td>13–14</td><td>Caustic soda (lye), drain cleaner</td></tr></table>' +
    '<ul><li>Acids and bases <b>cancel each other</b> (neutralise), making salt and water. Vinegar on bicarb fizzes because it makes carbon dioxide gas as well.</li>' +
    '<li><b>Strong bases are worse on skin than most acids</b>: they turn skin fat into soap and keep burning deeper. Rinse with lots of running water for at least 20 minutes. Do not try to "neutralise" a burn on skin or in eyes with vinegar.</li></ul>' +
    '<h3>Make a pH tester</h3><p>Chop red cabbage, cover with just-boiled water, let it stand 10 minutes, strain. The purple juice turns pink-red in acid and green-yellow in a base. Soak paper strips in it and dry them for test papers. Good for soil, soap and a science lesson with children.</p>' },
  { id: 'nevermix', icon: '☠️', t: 'Never mix these', k: 'bleach ammonia vinegar mix toxic gas chlorine chloramine cleaning danger',
    body: '<div class="danger"><b>These mixtures make poisonous gas.</b> If it happens: get everyone out into fresh air, open windows from outside if you can, and call 000 or Poisons Information 13 11 26.</div><ul>' +
    '<li><b>Bleach + ammonia</b> (some glass cleaners, urine): chloramine gas. Bleach in a nappy bucket or on a cat tray can do this.</li>' +
    '<li><b>Bleach + any acid</b> (vinegar, lemon, toilet or descaling cleaners, brick acid): chlorine gas.</li>' +
    '<li><b>Bleach + methylated spirits or other alcohol</b>: chloroform and other harmful compounds.</li>' +
    '<li><b>Different drain cleaners</b> together, or one after another: violent heat and spattering.</li>' +
    '<li><b>Hydrogen peroxide + vinegar</b> in one bottle: a corrosive acid.</li>' +
    '<li><b>Pool chlorine + anything organic</b> (oil, brake fluid, petrol, garden fertiliser): can catch fire by itself. Store it alone, dry and cool.</li></ul>' +
    '<div class="tip">The rule: <b>one cleaner at a time</b>, rinse between, and keep the window open.</div>' },
  { id: 'store', icon: '🏷️', t: 'Storing and labelling chemicals', k: 'storage label shed poison child safety sds',
    body: '<ul><li><b>Original container, original label</b>, always. Never put chemicals in drink bottles: it is the most common way children and adults get poisoned.</li>' +
    '<li>If you must decant, label it in big letters with what it is, the date, and "POISON".</li>' +
    '<li>Store high, locked, and away from food. Keep acids away from bases, and oxidisers (pool chlorine, fertiliser) away from fuels.</li>' +
    '<li>Read the <b>Safety Data Sheet (SDS)</b>: free from the maker\'s website for any product. It tells you the first aid, the gloves to use and what not to store it with. Print the ones you use most.</li>' +
    '<li>Dispose properly: councils run free household chemical collection days. Do not tip chemicals down drains or onto the ground near water.</li></ul>' +
    '<div data-list="chemshed"></div>' },
  { id: 'fire', icon: '🔥', t: 'Fire chemistry', k: 'fire triangle combustion oxygen fuel heat extinguisher smoke carbon monoxide',
    body: '<p>Fire needs three things: <b>fuel</b>, <b>heat</b> and <b>oxygen</b>. Take one away and it goes out. Every extinguisher works by removing one of them.</p>' +
    '<ul><li><b>Water</b> cools (removes heat). Never on oil, fat or live electrics.</li><li><b>Fire blanket or lid</b> smothers (removes oxygen). Best for a pan fire: turn off the heat, cover it, leave it covered.</li><li><b>Dry powder (ABE)</b> breaks the chemical reaction. Good all-rounder for home and car.</li></ul>' +
    '<h3>Carbon monoxide</h3><p>Anything burning with too little air makes carbon monoxide (CO): invisible, no smell, and it kills. Never run a generator, BBQ, gas heater or charcoal indoors, in a garage or in a tent. Headache, dizziness and sleepiness in more than one person at once is a warning sign: get outside.</p>' +
    '<p>Lighting and managing fires outdoors: <a href="xapp:1/survive.html#/g/fire">Survive &amp; Hunt</a>.</p>' },
  { id: 'rust', icon: '🔩', t: 'Rust and corrosion', k: 'rust corrosion iron steel galvanised oil protect',
    body: '<ul><li>Rust is iron + oxygen + water. Salt and acid speed it up. Keep tools dry and oiled; wipe them after use.</li>' +
    '<li><b>Galvanised</b> steel is zinc-coated: the zinc corrodes first and protects the steel. Do not weld or heat galvanised metal: the zinc fumes make you very sick.</li>' +
    '<li><b>Two different metals</b> touching in the wet (copper on steel, aluminium on steel) eat each other. Use the right fixings for roofs and tanks.</li>' +
    '<li>Remove light rust with steel wool and oil, or soak small parts in vinegar for a day, then scrub, rinse, dry and oil straight away.</li></ul>' },
  { id: 'salts', icon: '🧂', t: 'Salts, crystals and solutions', k: 'salt dissolve solution saturated brine crystal concentration',
    body: '<ul><li>A <b>solution</b> is something dissolved evenly in a liquid. Hot water dissolves more of most solids than cold.</li>' +
    '<li><b>Concentration</b> is how much is in how much: grams per litre, or percent. 10% brine is 100 g of salt made up to 1 litre.</li>' +
    '<li><b>Saturated</b>: no more will dissolve. For brine pickling, an egg floats in about 10% brine (a rough old test).</li>' +
    '<li><b>Diluting</b>: to halve a strength, add the same amount of water. Always add strong chemicals <b>to</b> water, never water to them, so any spattering is weak.</li></ul>' +
    '<div data-calc="dilute"></div>' },
  { id: 'kitchen', icon: '🍞', t: 'Kitchen chemistry', k: 'yeast baking soda fermentation browning vinegar pickling',
    body: '<ul><li><b>Yeast</b> eats sugar and makes carbon dioxide (rises bread) and alcohol. Too hot (over about 50 °C) kills it.</li>' +
    '<li><b>Bicarb soda</b> needs an acid (buttermilk, yoghurt, lemon) to rise. Baking powder already has the acid mixed in.</li>' +
    '<li><b>Browning</b> (toast, roast meat) is sugars and proteins reacting at high heat: it makes most of the flavour.</li>' +
    '<li><b>Fermenting</b> vegetables: good bacteria make lactic acid, which stops bad ones.</li>' +
    '<li><b>Salt, sugar, acid and drying</b> preserve food by taking water away from germs.</li></ul>' +
    '<p>Safe preserving recipes and times: <a href="xapp:2/books.html#keep">Food, Water &amp; Health</a>.</p>' },
  { id: 'firstaid', icon: '🚿', t: 'Chemical splashes and fumes: first steps', k: 'chemical burn splash eye skin fumes swallowed poison first aid',
    body: '<div class="danger">Call <b>000</b> for anything serious, and <b>Poisons Information 13 11 26</b> (24 hours) for advice. Have the product label in your hand when you call.</div><ul>' +
    '<li><b>Skin</b>: take off contaminated clothing, rinse with lots of cool running water for at least 20 minutes. Do not try to neutralise.</li>' +
    '<li><b>Eyes</b>: hold the eyelids open and flush with gently running water for at least 20 minutes, from the nose side outwards. Then get medical help.</li>' +
    '<li><b>Fumes</b>: get into fresh air straight away. Don\'t go back in for someone without proper breathing protection; call 000.</li>' +
    '<li><b>Swallowed</b>: call 13 11 26. Do not make them vomit unless told to.</li></ul>' +
    '<p>Full first aid: <a href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt</a>.</p>' },
  { id: 'water', icon: '💧', t: 'Water chemistry: hard, soft and why it matters', k: 'hard water soft scale calcium rainwater soap lather',
    body: '<ul><li><b>Hard water</b> has a lot of dissolved calcium and magnesium (common in bore water). It leaves white scale on kettles and makes soap form scum instead of lather.</li>' +
    '<li><b>Soft water</b> (rainwater) lathers easily: use less soap and less washing powder.</li>' +
    '<li>Vinegar dissolves scale: soak kettle and shower heads, then rinse well.</li>' +
    '<li>Washing soda softens hard water for laundry.</li>' +
    '<li>Rainwater is slightly acidic and can slowly dissolve copper and lead from old pipes and roofing. Don\'t collect drinking water from lead-flashed or old painted roofs.</li></ul>' +
    '<p>Making water safe to drink: <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</p>' },
  { id: 'fuels', icon: '⛽', t: 'Fuels and storing them safely', k: 'fuel petrol diesel kerosene gas lpg storage shelf life',
    body: '<table><tr><th>Fuel</th><th>Keeps</th><th>Notes</th></tr>' +
    '<tr><td>Petrol</td><td>3–6 months; up to about a year with stabiliser</td><td>Vapour is heavier than air and flows to pilot lights. Approved containers only, in a ventilated shed.</td></tr>' +
    '<tr><td>Diesel</td><td>About a year; longer if dry and cool</td><td>Water in tanks grows "diesel bug" sludge. Keep tanks full to cut condensation.</td></tr>' +
    '<tr><td>Kerosene</td><td>Years if sealed</td><td>Lamps and heaters made for it only. Never use petrol in a kero appliance.</td></tr>' +
    '<tr><td>LPG (gas bottles)</td><td>Gas doesn\'t go off; bottles need testing every 10 years</td><td>Store upright, outside, away from drains (it sinks). Check the test date stamped on the collar.</td></tr>' +
    '<tr><td>Firewood</td><td>Years</td><td>Season 6–12 months; wet wood smokes and builds up creosote in flues.</td></tr></table>' +
    '<div class="law">Most councils and states limit how much fuel you can keep at home without approval. Check with your council or state dangerous goods regulator before storing large amounts.</div>' }
  ] });
