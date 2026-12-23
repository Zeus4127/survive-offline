/* records.js (SK Pro, 18 Nov 2026): new guide for SK People & Groups.
   Records, stores and rations: the books a group keeps, counting stores, ration maths with worked examples,
   sharing fairly, site maps, weights and measures. Replaces the old thin group notebook and rebuild records,
   standards and commons chapters. Figures: Sphere Handbook 2018 (15 L water, 2,100 kcal, 1 toilet per 20),
   USDA FoodData Central for food energy. Written in our own words. */
Book.add({
  id: 'records', title: 'Records, stores and rations', icon: 'list',
  sub: 'Know what you have, how long it lasts, and share it so nobody feels cheated',
  intro: 'A group that counts its stores weekly and writes it down can plan months ahead. A group that guesses runs out without warning and starts accusing each other. These chapters show what to record, how to count, and how to work out rations with real numbers.',
  chapters: [

  { id: 'books', icon: 'book', t: 'The six books every group keeps',
    k: 'records register census ledger log book notebook paperwork admin',
    q: 'Keep six records, on paper with a copy on a phone: the people register, the stores ledger, the work and watch roster, the decisions log, the incident and health book, and the trade ledger. One person is records officer. Paper is the master: phones die.',
    body: `
<h3>The six books</h3>
<table><tr><th>Book</th><th>What goes in</th><th>Updated</th></tr>
<tr><td>1. People register</td><td>Name, age, household, skills, health needs and allergies, next of kin, date joined</td><td>On joining, leaving, birth, death</td></tr>
<tr><td>2. Stores ledger</td><td>Every item in and out of common stores, with date, amount and who</td><td>Every time; full count weekly</td></tr>
<tr><td>3. Work and watch roster</td><td>Who does which job when, and hours</td><td>Daily</td></tr>
<tr><td>4. Decisions log</td><td>What was decided, by whom, who does it, by when</td><td>Each meeting</td></tr>
<tr><td>5. Incident and health book</td><td>Injuries, illness, treatments given, medicines used, incidents at the gate, disputes and hearings</td><td>Same day</td></tr>
<tr><td>6. Trade ledger</td><td>Swaps and credit with outsiders and between households</td><td>Each trade</td></tr></table>
<p>All six except the health book are in Tools as trackers on this phone. Health details are private: keep them in a paper book held by the health lead.</p>
<h3>Materials</h3>
<ul><li>Hard-cover A4 notebooks or school exercise books, one per book. Pencil survives water better than many pens; a ballpoint (Bic Cristal) is fine if kept dry.</li>
<li>A lidded plastic box (a 20 L Sistema or similar food storage tub, or a sealed ammo-style tin) as the records box. Keep it away from the kitchen fire.</li>
<li>Copy the people register and stores totals monthly into a second book kept in another building.</li></ul>
<h3>How to write an entry</h3>
<p>Date, what, how much (with the unit), who, signature or initials. Never rub out: cross out with one line and initial it. That makes the records trusted at a hearing.</p>
<h3>Common mistakes</h3>
<ul><li>Records on one phone only. When it breaks or the battery dies, everything is gone.</li>
<li>Amounts without units ("3 rice": bags? kilos? cups?).</li>
<li>Only the leader can read the ledger. Open books stop suspicion.</li></ul>`,
    scale: { 1: '<p>Alone: one notebook with three sections, stores, health and a diary.</p>', 10: '<p>About 10: one records officer keeps all six in one box.</p>', 70: '<p>Up to 70: a records officer plus one recorder per household. The stores ledger is kept by the stores officer, who is not the coordinator.</p>' },
    src: 'UNHCR Emergency Handbook, registration and distribution records; Sphere Handbook 2018; our own words' },

  { id: 'stocktake', icon: 'pack', t: 'Counting your stores (stocktake)',
    k: 'stocktake inventory count stores pantry food store warehouse first in first out rotation',
    q: 'Count everything once in week one, then the main items weekly and everything monthly. Two people count together, one counts and one writes. Record food in kilograms, water and fuel in litres, medicine in doses. Use oldest first.',
    body: `
<h3>How to count</h3>
<ol><li>Sort by type: water, grains and flour, legumes, oils and fats, sugar and honey, tins, dairy powder, salt, fuel, medicines, batteries, seeds, hygiene, tools.</li>
<li>Weigh or read labels. A bathroom scale works for bags: weigh yourself, then yourself holding the bag, and subtract.</li>
<li>Write: item, size, number, total, best-before date, where it is.</li>
<li>Two people sign the count.</li>
<li>Work out <b>days of food</b> and <b>days of water</b> (next chapter) and post them on the board.</li></ol>
<h3>Storage that lasts</h3>
<table><tr><th>Food</th><th>Kept well, lasts about</th><th>Keep it</th></tr>
<tr><td>White rice, dry pasta</td><td>2 to 5 years, much longer sealed with oxygen absorbers</td><td>Sealed buckets, cool, dark</td></tr>
<tr><td>Wheat grain (whole)</td><td>10 years or more sealed</td><td>Food-grade buckets with lids</td></tr>
<tr><td>Flour</td><td>6 to 12 months (wholemeal less)</td><td>Airtight, cool</td></tr>
<tr><td>Dried beans, lentils</td><td>2 to 10 years (cook slower when old)</td><td>Sealed</td></tr>
<tr><td>Rolled oats</td><td>1 to 2 years</td><td>Sealed</td></tr>
<tr><td>Cooking oil</td><td>1 to 2 years sealed, months once opened</td><td>Dark, cool</td></tr>
<tr><td>Tinned food</td><td>Well past best-before if tins are sound</td><td>Throw out bulging, rusted through or leaking tins</td></tr>
<tr><td>Sugar, salt, honey</td><td>Indefinite if dry</td><td>Sealed</td></tr></table>
<h3>Rules</h3>
<ul><li>First in, first out. Put new stock behind old.</li>
<li>Two keys for the reserve store, held by two different people.</li>
<li>Check monthly for weevils, mice and damp. Freeze grain 72 hours (if a freezer runs) or seal with oxygen absorbers to kill weevils.</li></ul>`,
    scale: { 1: '<p>Alone: count weekly, it takes 10 minutes.</p>', 10: '<p>About 10: one stores officer and one helper, 1 hour weekly.</p>', 70: '<p>Up to 70: a store room with shelves labelled by type, a weekly count of main items and a monthly full count by two people from different households.</p>' },
    src: 'USDA and Utah State University Extension food storage shelf-life guides; our own words' },

  { id: 'rations', icon: 'calc', t: 'Ration maths: how long will it last?',
    k: 'rations calories kcal per person per day water litres how long food last maths worked example',
    q: 'Work in calories and litres, not in meals. Plan 2,100 kcal per person a day (more for hard work, less for small children) and 15 litres of water per person a day for drinking, cooking and washing (3 L to drink at the very least). Days of food = total kcal held ÷ (people × 2,100).',
    body: `
<h3>The numbers to plan with</h3>
<table><tr><th>Need</th><th>Per person per day</th><th>Notes</th></tr>
<tr><td>Food energy, mixed group</td><td>2,100 kcal</td><td>Sphere standard</td></tr>
<tr><td>Hard physical work (digging, hauling, cutting wood)</td><td>3,000 to 3,500 kcal</td><td>Adult men doing field work can need more</td></tr>
<tr><td>Children 1 to 3 / 4 to 8 / 9 to 13</td><td>about 1,000 / 1,400 / 1,800 kcal</td><td>Teens need adult amounts</td></tr>
<tr><td>Pregnant or breastfeeding</td><td>add 300 to 500 kcal</td><td></td></tr>
<tr><td>Water, survival</td><td>2.5 to 3 L drinking</td><td>More in heat and hard work</td></tr>
<tr><td>Water, basic needs</td><td>15 L</td><td>Drinking, cooking, basic washing</td></tr>
<tr><td>Protein</td><td>about 50 to 60 g</td><td>Legumes plus grain give complete protein</td></tr></table>
<h3>Energy in common stores (kcal per kg, dry)</h3>
<table><tr><th>Food</th><th>kcal/kg</th><th>Food</th><th>kcal/kg</th></tr>
<tr><td>White rice</td><td>3,600</td><td>Cooking oil</td><td>8,800</td></tr>
<tr><td>Wheat flour</td><td>3,600</td><td>Sugar</td><td>4,000</td></tr>
<tr><td>Rolled oats</td><td>3,800</td><td>Honey</td><td>3,000</td></tr>
<tr><td>Dried pasta</td><td>3,700</td><td>Full-cream milk powder</td><td>5,000</td></tr>
<tr><td>Dried lentils or beans</td><td>3,400</td><td>Peanut butter</td><td>5,900</td></tr>
<tr><td>Tinned baked beans</td><td>about 800</td><td>Tinned tuna in oil</td><td>about 1,900</td></tr></table>
<h3>Worked example: 12 people, how long?</h3>
<p>Stores: 100 kg rice, 40 kg flour, 25 kg lentils, 20 L oil (about 18 kg), 15 kg sugar.</p>
<ul><li>Rice 100 × 3,600 = 360,000 kcal</li>
<li>Flour 40 × 3,600 = 144,000</li>
<li>Lentils 25 × 3,400 = 85,000</li>
<li>Oil 18 × 8,800 = 158,400</li>
<li>Sugar 15 × 4,000 = 60,000</li>
<li><b>Total 807,400 kcal.</b> Need 12 × 2,100 = 25,200 a day. <b>Lasts about 32 days.</b></li></ul>
<p>If the group cuts to 1,800 kcal a day for adults doing light work, it lasts about 37 days. Below 1,500 kcal people lose weight fast and work less: do that only for short spells while you find food.</p>
<h3>Worked example: water</h3>
<p>A 5,000 L poly tank, 12 people at 15 L each = 180 L a day: <b>about 28 days</b> with no rain. At 3 L each drinking only = 36 L a day, about 139 days. Each 1 mm of rain on 100 m² of roof gives about 100 L, less about 20% losses.</p>
<p>Use the <b>Group planner</b> and <b>How long will it last?</b> calculators in Tools to do this in seconds.</p>
<h3>When stores are running low</h3>
<ol><li>Post days left on the board. Do not hide it.</li>
<li>Cut waste first: cook once a day in bulk, use all scraps, no feeding pets from people's stores.</li>
<li>Protect the vulnerable: children, pregnant women, the sick get their full share.</li>
<li>Put more people on food finding and growing (SK Food, Water &amp; Health) at least 3 weeks before you run out.</li></ol>`,
    scale: { 1: '<p>Alone: 2,100 kcal is about 600 g of dry rice or flour a day, or 250 g of oil. A 20 kg bag of rice is about 34 days of energy for one, but add legumes and oil for protein and fat.</p>',
      10: '<p>About 10: 21,000 kcal a day, about 6 kg of dry staples. A month needs about 180 kg of grain and legumes plus oil.</p>',
      70: '<p>Up to 70: 147,000 kcal a day, about 40 kg of dry staples. A month is about 1.2 tonnes. Water at 15 L is 1,050 L a day: roof water, a bore or a creek with treatment is essential.</p>' },
    src: 'Sphere Handbook 2018 (food security and WASH standards: 2,100 kcal, 15 L); USDA FoodData Central (energy values); NHMRC Nutrient Reference Values for Australia and New Zealand (children and pregnancy)' },

  { id: 'sharing', icon: 'people', t: 'Sharing stores fairly',
    k: 'sharing distribution fair share common stores private property households rations queue',
    q: 'Agree in the charter what is common and what is private. Share common food by need, not by status: same base ration for every adult, set amounts for children, extra for hard work or illness by group vote. Serve in the open, by a rostered server, from a written list.',
    body: `
<h3>Common and private</h3>
<ul><li><b>Common:</b> bulk food, water, fuel, medicines, seeds, shared tools, vehicles brought into the group.</li>
<li><b>Private:</b> clothes, personal items, keepsakes, small personal snacks, a person's own tools if agreed.</li>
<li>Write the line down. Most fights are about things nobody decided.</li></ul>
<h3>A fair way to serve</h3>
<ol><li>One meal cooked centrally if possible: it uses less fuel and is easy to share fairly.</li>
<li>A rostered server who changes daily, using a set ladle or cup size.</li>
<li>Children and the sick served first, server last.</li>
<li>Seconds only after everyone has had firsts.</li>
<li>Households cooking separately get dry rations weighed in front of a witness, recorded in the ledger.</li></ol>
<h3>Luxuries</h3>
<p>Coffee, tea, sugar, alcohol, tobacco, chocolate and the like cause more fights than staples. Share them by a simple equal ration per adult, or use them as rewards for extra hours on hard jobs, as the group agrees.</p>`,
    scale: { 1: '<p>Alone, not needed.</p>', 10: '<p>About 10: one kitchen, one pot.</p>', 70: '<p>Up to 70: a central kitchen or weekly dry ration per household by headcount, weighed and signed for.</p>' },
    src: 'WFP and UNHCR food distribution guidelines; Ostrom, Governing the Commons (1990); our own words' },

  { id: 'sitemap', icon: 'map', t: 'Map your site',
    k: 'site map plan layout sketch property map water toilets fire assembly point',
    q: 'Draw one plan of your site to scale on grid paper: buildings, water sources and tanks, toilets, food stores, fuel, gardens, fences, gates, paths, the fire assembly point and hazards. Keep it updated and pinned up. It is how newcomers learn the place and how you plan.',
    body: `
<h3>How to draw it</h3>
<ol><li>Pace out the boundary. Most adults walk about 1.3 m per two steps: count, then check against a measured 10 m line.</li>
<li>Grid paper at 1 square = 2 m (small block) or 10 m (farm).</li>
<li>Mark north. Mark slope with arrows downhill.</li>
<li>Draw buildings, then everything below in a colour code.</li></ol>
<h3>What to mark</h3>
<ul><li>Blue: water: tanks with size, taps, bore, creek, where water pools.</li>
<li>Brown: toilets, pits, compost. At least 30 m from water and downhill.</li>
<li>Green: gardens, orchard, animal pens.</li>
<li>Red: hazards (fuel, gas bottles, chemicals, steep drops, old wells), fire extinguishers, the assembly point.</li>
<li>Black: gates, paths, watch posts.</li></ul>
<p>For bigger areas and printed topo maps, see maps and navigation in SK Survive &amp; Hunt.</p>`,
    scale: { 1: '<p>Alone: a quick sketch in the notebook.</p>', 10: '<p>About 10: one A3 plan on the wall.</p>', 70: '<p>Up to 70: a master plan plus a plan per household area, and a numbered list of buildings.</p>' },
    src: 'Sphere Handbook 2018 (siting toilets 30 m from water); our own words' },

  { id: 'measures', icon: 'calc', t: 'Weights and measures you can trust',
    k: 'weights measures standards scale balance litre metre kilogram calibration trade fair measure',
    q: 'Agree one set of standard measures for the group and keep them in the records box: a 1 L jug, a 1 m stick, and known weights (a sealed 1 L water bottle weighs 1 kg). Check any scale against them before trading or sharing rations.',
    body: `
<h3>Standards you can make</h3>
<ul><li><b>1 kilogram:</b> 1 litre of clean water weighs 1 kg. A sealed 1 L bottle filled to the line is a good standard. A 600 mL bottle of water weighs about 0.6 kg.</li>
<li><b>Coins:</b> an Australian 20c coin weighs 11.3 g, a $1 coin 9 g, a 5c coin 2.83 g. Useful small weights.</li>
<li><b>1 metre:</b> cut a straight stick against a steel tape and mark 10 cm divisions. Burn the marks in.</li>
<li><b>1 litre:</b> mark a jug against a known 1 L bottle.</li></ul>
<h3>Making a balance</h3>
<p>A straight stick hung exactly at its middle, with a container hung the same distance from the middle on each side, is a balance. Put the standard on one side and the goods on the other. Check it is level empty first.</p>
<h3>For trade</h3>
<ul><li>Both sides use the group's standards, checked in front of each other.</li>
<li>Write the measure in the trade ledger: "5 kg potatoes (weighed on the group balance)".</li></ul>`,
    scale: { 1: '<p>Alone: know your hand span and pace length.</p>', 10: '<p>About 10: one set of standards in the records box.</p>', 70: '<p>Up to 70: a measures officer who checks every scale monthly.</p>' },
    src: 'Royal Australian Mint coin specifications; National Measurement Institute (Australia), legal measurement basics' }
  ]
});
