/* Thriving for the long haul: when shops, power and hospitals are gone for years. Own words. Facts checked against free
   sources: USDA and state agriculture departments (livestock, grain, soil), Seed Savers' published isolation guidance,
   WHO (sanitation, safe motherhood, breastfeeding, newborn care), NCCIH (herbs). */
Book.add({
  id: 'thrive', title: 'Thriving for the long haul', icon: '🌾', sub: 'Book 12', wide: true,
  tile: 'When shops, power and hospitals are gone for years: grain, soil, seed and breeding at scale, a medicine garden, midwifery, village sanitation.',
  intro: 'The rest of this app helps a household through weeks or months. This book is for the long haul: years without supply chains, power or modern hospitals, when a community must feed, heal and keep itself clean the way people did a few hundred years ago, but with today\'s knowledge. Each chapter assumes no bought inputs.',
  chapters: [
    { id: 'plan', icon: '🗺️', t: 'The first year: priorities', k: 'collapse long term priorities plan community first year',
      body: '<ol><li><b>Water and sanitation first.</b> Safe drinking water and separating human waste from water and food prevent the diseases that killed most people in history (cholera, typhoid, dysentery).</li>' +
        '<li><b>Calories next.</b> Stored grain and the fastest calorie crops (potatoes, sweet potato, pumpkin, beans, corn) while longer projects establish.</li>' +
        '<li><b>Keep the seed.</b> Every crop grown must leave seed for next year. Losing a variety can mean losing that food for good.</li>' +
        '<li><b>Protect breeding animals.</b> Eat surplus males and old stock; never eat the breeding females or the best sire in a hungry winter.</li>' +
        '<li><b>Shelter and fuel</b> for the first winter (see Machines, Power &amp; Build).</li>' +
        '<li><b>Skills over stuff.</b> Write down what each person knows. Teach every skill to at least two others.</li>' +
        '<li><b>Organise.</b> Shared labour, shared tools, a food store under group control, and fair rules (see Knowledge &amp; People).</li></ol>' +
        '<p class="xnote">Running a group, trading and keeping order: <a class="xapp" href="xapp:4/index.html">Knowledge &amp; People</a>. Shelter, tools, power: <a class="xapp" href="xapp:3/index.html">Machines, Power &amp; Build</a>.</p>' },
    { id: 'soil', icon: '🪱', t: 'Soil fertility without fertiliser', k: 'soil fertility manure green manure legumes crop rotation humanure compost nitrogen',
      body: '<p>Every harvest removes nutrients. Without bought fertiliser, they must come back from manure, compost, legumes and ash, or yields fall year after year.</p>' +
        '<ul><li><b>Legumes</b> (beans, peas, clover, lucerne, broad beans, cowpeas) carry bacteria on their roots that fix nitrogen from the air. Grow them in every rotation and dig in or compost the leftover plants.</li>' +
        '<li><b>Green manure:</b> sow a cover crop (oats with vetch or field peas in winter; cowpeas or lablab in summer), cut it as it starts to flower, and leave it on or dig it in. It feeds the soil and smothers weeds.</li>' +
        '<li><b>Animal manure</b> is the backbone of old farming. Run animals over fields after harvest, or collect manure from pens and compost it. Rule of thumb from traditional mixed farms: about 1 cow or 5 to 8 sheep or goats can keep roughly a hectare of crop land in heart if all their manure goes back.</li>' +
        '<li><b>Rotation</b> (a common four-field pattern): 1) heavy feeders (corn, cabbages, pumpkins) after manure; 2) roots (potatoes, carrots); 3) legumes; 4) pasture or fallow grazed by animals. Then back to 1.</li>' +
        '<li><b>Wood ash</b> returns potash and lime; <b>bone</b> (burnt and crushed, or composted) returns phosphorus; <b>seaweed</b> (where legal to collect) adds trace elements.</li>' +
        '<li><b>Human waste:</b> composted thoroughly in a well-run system for at least a year (WHO guidance on safe use of excreta) it can go on fruit trees and non-root crops. Never fresh, and never on vegetables eaten raw.</li></ul>' },
    { id: 'grain', icon: '🌾', t: 'Growing and processing grain by hand', k: 'wheat oats barley corn grain threshing winnowing milling flour sickle',
      body: '<ul><li><b>Which grain:</b> wheat and barley in cool winters; oats in cool, wet areas; corn (maize), sorghum and millet in warm summers. Corn is the easiest to grow, harvest and store by hand.</li>' +
        '<li><b>How much:</b> one adult eating mostly grain needs very roughly 150 to 200 kg a year. Hand-grown wheat often yields 1 to 3 tonnes per hectare, so plan about 0.1 to 0.2 hectare of grain per person, plus seed for next year (keep 10 to 15% of the harvest).</li>' +
        '<li><b>Harvest</b> when the grain is hard and can\'t be dented with a thumbnail. Cut with a sickle or scythe, tie in sheaves, and stand them in stooks to finish drying.</li>' +
        '<li><b>Thresh</b> by beating the dry heads on a clean tarp or floor with a flail, or by walking animals over them.</li>' +
        '<li><b>Winnow:</b> pour the grain from a height in a steady breeze, or in front of a fan, so the light chaff blows away.</li>' +
        '<li><b>Dry and store</b> below about 13% moisture (it should crack, not squash, between the teeth) in sealed, rodent-proof bins.</li>' +
        '<li><b>Mill</b> with a hand grain mill (store one: they are cheap now and priceless later) or a pair of stones. Whole-grain flour goes rancid in weeks: grind as needed.</li>' +
        '<li><b>Corn:</b> soaking dried corn in a lime (calcium hydroxide) or wood-ash solution before cooking (nixtamalisation) releases niacin. Communities living on untreated corn develop pellagra.</li></ul>' },
    { id: 'scale', icon: '🏚️', t: 'Preserving food for a community', k: 'preserving at scale smokehouse root cellar salting barrels drying grain store village',
      body: '<ul><li><b>Grain store:</b> the most important building. Raised off the ground, dry, rodent-proof (metal bins, rat guards on posts), and guarded. Keep a written record of what goes in and out.</li>' +
        '<li><b>Root cellar or clamp:</b> for potatoes, carrots, turnips, cabbages, apples. A clamp is a mound of roots on straw, covered with straw and then soil, with a vent; it keeps for months in cool climates.</li>' +
        '<li><b>Smokehouse:</b> a small shed with the fire box outside and below, smoke led in by a pipe or trench so the meat stays cool. Combined with salting it preserves meat and fish for months.</li>' +
        '<li><b>Salting in barrels:</b> pack meat or fish in layers of salt (dry cure) or a strong brine that floats an egg. Keep cool. Soak in several changes of water before cooking. Salt becomes a key trade good: store plenty, and learn how your coast or salt lakes can supply it (evaporating sea water in shallow pans).</li>' +
        '<li><b>Drying at scale:</b> racks in the sun and wind, under cover from rain and screened from flies; solar dryers (see Keep food). Dried fruit, vegetables, fish and jerky are light and easy to store.</li>' +
        '<li><b>Fermenting at scale:</b> barrels of sauerkraut or fermented vegetables (2 to 3% salt), kept cool and weighted under the brine.</li>' +
        '<li><b>Seasonal slaughter:</b> kill surplus animals at the start of the cold season, when feed runs short and meat keeps longer.</li>' +
        '<li><b>Canning</b> stops when lids run out. Store reusable-lid jars and spare seals if you plan to keep canning; otherwise rely on drying, salting, smoking, fermenting and cool storage.</li></ul>' },
    { id: 'seeds', icon: '🌱', t: 'Seed saving for the long term', k: 'seed saving population size isolation distance cross pollination seed bank',
      body: '<p>Saving seed from a few plants works for a season or two. Keeping a variety healthy for decades needs enough parent plants and isolation from other varieties.</p>' +
        '<table><tr><th>Crop</th><th>Pollination</th><th>Isolation from other varieties (home seed saving)</th><th>Plants to save from</th></tr>' +
        '<tr><td>Beans, peas, lettuce, tomatoes</td><td>Mostly self</td><td>A few metres</td><td>6 to 20+</td></tr>' +
        '<tr><td>Capsicum, chilli, eggplant</td><td>Self, some insect crossing</td><td>About 20 to 50 m, or bag the flowers</td><td>6 to 20</td></tr>' +
        '<tr><td>Pumpkins, zucchini, squash, cucumber, melon</td><td>Insects</td><td>About 400 m to 800 m, or hand-pollinate and tape flowers</td><td>6 to 25</td></tr>' +
        '<tr><td>Brassicas (cabbage, broccoli, kale)</td><td>Insects, need a partner plant</td><td>About 800 m</td><td>20 to 50+</td></tr>' +
        '<tr><td>Corn</td><td>Wind</td><td>About 800 m to 1.5 km, or plant at different times</td><td>100 to 200+</td></tr>' +
        '<tr><td>Carrots, onions, beetroot</td><td>Insects or wind; biennial (seed in year 2)</td><td>About 800 m (beetroot and silverbeet cross with each other)</td><td>20 to 50+</td></tr></table>' +
        '<ul><li><b>Choose the best plants</b> as parents: healthy, true to type, early, productive, suited to your conditions. Over years your seed adapts to your place.</li>' +
        '<li><b>Too few parents</b> causes "inbreeding depression" in corn, brassicas and onions: weak plants and low yields.</li>' +
        '<li><b>Store</b> dry seed cool, dark and dry (in sealed jars with a desiccant). Most seed lasts 2 to 5 years; onion and parsnip only 1 to 2. Keep a seed bank shared across families so one fire or flood can\'t wipe out a variety.</li>' +
        '<li><b>Test germination</b> each year: 10 seeds on a damp paper towel in a bag; count how many sprout.</li>' +
        '<li>Isolation figures are general home-gardener guidance from seed-saving organisations; commercial seed growers use larger distances.</li></ul>' },
    { id: 'breeding', icon: '🐑', t: 'Breeding livestock for the long term', k: 'breeding livestock gestation inbreeding ram buck bull selection rams herd',
      body: '<table><tr><th>Animal</th><th>Pregnancy (about)</th><th>Breeding age (female, about)</th><th>Notes</th></tr>' +
        '<tr><td>Chicken</td><td>21 days in the egg</td><td>From about 5 to 6 months</td><td>1 rooster to about 8 to 12 hens. Keep broody hens: they hatch and raise chicks without power.</td></tr>' +
        '<tr><td>Rabbit</td><td>31 days</td><td>5 to 6 months</td><td>Take the doe to the buck.</td></tr>' +
        '<tr><td>Pig</td><td>about 114 days</td><td>7 to 8 months</td><td>"3 months, 3 weeks, 3 days".</td></tr>' +
        '<tr><td>Sheep</td><td>about 147 days</td><td>7 to 12 months+ (depending on breed and growth)</td><td>1 ram to about 30 to 50 ewes.</td></tr>' +
        '<tr><td>Goat</td><td>about 150 days</td><td>7 to 10 months (when big enough)</td><td>1 buck to about 25 to 30 does.</td></tr>' +
        '<tr><td>Cattle</td><td>about 283 days</td><td>15 months+</td><td>1 bull to about 25 to 40 cows.</td></tr>' +
        '<tr><td>Horse</td><td>about 340 days</td><td>3 years+</td><td>Working animals for transport and ploughing.</td></tr></table>' +
        '<ul><li><b>Avoid inbreeding:</b> change the male every couple of generations, or swap males with other groups. Never mate full brothers and sisters or parents with offspring if you can help it. Inbreeding leads to weak, small and sick animals.</li>' +
        '<li><b>Select</b> females that conceive easily, give birth without help, raise their young well, stay healthy on local feed and have a calm temperament. Cull the rest for meat.</li>' +
        '<li><b>Hardy breeds</b> matter more than high production when there is no bought feed, vet or medicine.</li>' +
        '<li><b>Records:</b> write down every mating, birth, death and problem. A simple book is enough.</li>' +
        '<li><b>Birthing:</b> most births need no help. Call for experienced help if a female strains hard for more than about 30 to 60 minutes with nothing showing, or a leg or head is coming wrong.</li></ul>' },
    { id: 'feed', icon: '🌿', t: 'Feeding animals without bought feed', k: 'animal feed pasture hay fodder silage grazing rotation',
      body: '<ul><li><b>Pasture is the main feed.</b> Rotational grazing (moving animals to a fresh paddock every few days and resting the grass for weeks) grows far more feed than set grazing.</li>' +
        '<li><b>Hay</b> for winter or drought: cut grass or lucerne before it seeds, dry it in the field for a few days, store it dry under cover. A cow needs very roughly 2 to 3% of its body weight in dry feed a day.</li>' +
        '<li><b>Fodder trees and shrubs</b> (saltbush, tagasaste, mulberry, willow, kurrajong in drought) feed stock when grass fails.</li>' +
        '<li><b>Chickens</b> forage for insects and seeds, eat kitchen scraps and garden waste, and do well on grain plus greens. Free-ranging cuts feed needs but raises losses to foxes.</li>' +
        '<li><b>Pigs</b> eat surplus vegetables, fallen fruit, whey and grain. (Today, feeding meat scraps to pigs is illegal because it spreads disease; the disease risk remains even after a collapse.)</li>' +
        '<li><b>Salt and minerals:</b> grazing animals need salt; provide a lick.</li>' +
        '<li><b>Match numbers to feed.</b> Too many animals for the land is the most common failure. Sell or eat down before winter or drought, not after.</li></ul>' },
    { id: 'herbgarden', icon: '🌼', t: 'A medicine garden: what is worth growing', k: 'medicine garden herbs aloe peppermint ginger chamomile calendula willow evidence',
      body: '<p>Without pharmacies, a few plants with real evidence are worth growing. They help with minor problems only; serious illness still needs the treatments in the Medicine book. Evidence tags as in <a href="books.html#medkit/healing">Healing plants</a>.</p>' +
        '<table><tr><th>Plant</th><th>Use</th><th>Evidence</th></tr>' +
        '<tr><td>Aloe vera</td><td>Gel on minor burns and sunburn</td><td><span class="ev some">some</span></td></tr>' +
        '<tr><td>Ginger</td><td>Nausea, motion sickness</td><td><span class="ev some">some</span></td></tr>' +
        '<tr><td>Peppermint</td><td>Tea for indigestion; oil capsules for bowel cramps</td><td><span class="ev some">some</span></td></tr>' +
        '<tr><td>Chamomile</td><td>Tea for mild sleep or nervous upset</td><td><span class="ev weak">weak</span></td></tr>' +
        '<tr><td>Willow (bark)</td><td>Pain (salicin, related to aspirin)</td><td><span class="ev some">some</span></td></tr>' +
        '<tr><td>Honey (from your bees)</td><td>Wound dressing (sterile medical honey works best); cough in children over 1</td><td><span class="ev some">some</span></td></tr>' +
        '<tr><td>Citrus, rosehip, Kakadu plum, potatoes</td><td>Vitamin C, prevents scurvy</td><td><span class="ev strong">good</span></td></tr>' +
        '<tr><td>Garlic, onion</td><td>Food; not a proven antibiotic</td><td><span class="ev none">none</span></td></tr></table>' +
        '<div class="warn">Avoid home remedies with known harm: comfrey taken by mouth (liver damage), pennyroyal (liver failure), and concentrated essential oils swallowed. Opium poppies and similar plants are illegal to grow without a licence in Australia, and dangerous to dose.</div>' +
        '<p>Most important "medicine" in a collapse: clean water, soap, good food, a clean birth, splinting broken bones, and cleaning wounds well.</p>' },
    { id: 'midwife', icon: '🤱', t: 'Midwifery basics: pregnancy to newborn', k: 'midwife pregnancy antenatal birth postpartum breastfeeding newborn care bleeding',
      body: '<p>Before modern care, childbirth was a leading cause of death for women. Most of those deaths came from heavy bleeding, infection, high blood pressure and obstructed labour. These are the basics a community birth helper should know (World Health Organization safe motherhood guidance). Learn from a trained midwife while you can.</p>' +
        '<h3>Pregnancy</h3><ul><li>Good food, iron-rich foods, rest, no alcohol or smoking. Folate before and in early pregnancy prevents spine defects.</li>' +
        '<li><b>Danger signs:</b> bleeding, severe headache with blurred vision or swelling of face and hands (pre-eclampsia), fits, fever, waters breaking early, the baby moving less.</li></ul>' +
        '<h3>Birth</h3><ul><li>Clean hands, clean surface, clean cloths, a boiled blade and string. See <a href="books.html#medicine/birth">Emergency childbirth</a> for the steps.</li>' +
        '<li><b>Obstructed labour</b> (strong contractions for many hours with no progress, often more than 12 hours in a first labour after active labour starts) needs skilled help.</li></ul>' +
        '<h3>After the birth</h3><ul><li><b>Bleeding:</b> after the placenta, rub the top of the womb firmly until it feels hard like a grapefruit; put the baby to the breast. Keep checking the pads for the first hours.</li>' +
        '<li><b>Infection:</b> fever, smelly discharge or belly pain in the first weeks needs treatment. Cleanliness at the birth prevents most of it.</li>' +
        '<li><b>Breastfeeding</b> straight after birth and on demand: it protects the baby from infection and helps the womb contract. Exclusive breastfeeding for about 6 months is the WHO recommendation.</li></ul>' +
        '<h3>Newborn</h3><ul><li>Keep warm (skin to skin, a hat), dry, and feeding. Keep the cord stump clean and dry.</li>' +
        '<li><b>Danger signs:</b> not feeding, very sleepy or floppy, fast or difficult breathing, fever or cold, yellow skin in the first day, fits. These babies need the best help available, fast.</li></ul>' },
    { id: 'sanitation', icon: '🚽', t: 'Village sanitation and disease prevention', k: 'sanitation latrine cholera typhoid dysentery outbreak hygiene community disease',
      body: '<p>Before modern sanitation, cholera, typhoid and dysentery killed huge numbers of people. They all spread the same way: human waste getting into water or food. Stopping that is the single most important public health job.</p>' +
        '<ul><li><b>Latrines</b> at least 30 m from any well, spring or creek, downhill, and with the bottom at least 1.5 m above the water table. A lid or cover keeps flies off. Add ash or soil after each use.</li>' +
        '<li><b>One water source for drinking</b>, protected and treated; animals and washing kept well away.</li>' +
        '<li><b>Hand washing</b> with soap (or ash) after the toilet and before food.</li>' +
        '<li><b>Fly control:</b> cover food, cover latrines, bury or burn rubbish, compost manure properly.</li>' +
        '<li><b>Rats</b> spread disease and eat stores: rat-proof grain bins, traps, cats.</li>' +
        '<li><b>Outbreaks:</b> if several people get watery diarrhoea or fever, boil all water, separate the sick, have one carer who washes hands carefully, give oral rehydration (see <a href="books.html#medicine/gastro">Gastro</a>), and safely dispose of their waste.</li>' +
        '<li><b>Burials</b> at least 30 m from water sources and downhill of them.</li>' +
        '<li><b>Vaccinations</b> given now protect for years: make sure everyone is up to date (tetanus, measles, whooping cough and the rest) while you can.</li></ul>' },
    { id: 'salt', icon: '🧂', t: 'Salt, sugar, oil and other things you can\'t easily make', k: 'salt making sea water sugar oil honey render fat lard tallow vinegar',
      body: '<ul><li><b>Salt:</b> essential for people, animals and preserving. Store a lot now (it keeps forever). After that: evaporate clean sea water in shallow pans in the sun, or boil it down; about 30 to 35 g of salt per litre of sea water.</li>' +
        '<li><b>Sweetener:</b> honey from bees; sugar beet or sugar cane in suitable areas; dried fruit.</li>' +
        '<li><b>Fat and oil:</b> render animal fat (lard from pigs, tallow from cattle and sheep) by slowly heating fatty trimmings and straining. Sunflower seeds, olives and peanuts give oil with a press.</li>' +
        '<li><b>Vinegar:</b> leave fruit wine, cider or diluted honey (with a "mother" from unpasteurised vinegar) open to the air under cloth for weeks. Home vinegar\'s strength varies: don\'t rely on it for pickling safety unless you can test it.</li>' +
        '<li><b>Yeast:</b> keep a sourdough starter alive (see <a href="books.html#pantry/bread">Bread</a>).</li></ul>' }
  ]
});
