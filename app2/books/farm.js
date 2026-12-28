/* farm.js (SK Pro, 18 Nov 2026): new guide for SK Food, Water & Health.
   Farming to feed a group for years: how much land, grain and root crops by hand, rotation and fertility,
   tools, animals at the scale of 1, 10 and 70 people, animal health, and using the whole animal.
   Fills the gap owner named: the garden chapters were fine for a backyard, not for feeding a group.
   Yields are conservative hand-farming figures. Written in our own words, sources named per chapter. */
Book.add({
  id: 'farm', title: 'Farming to feed a group', icon: 'leaf',
  sub: 'Grain, roots, rotation and animals, with the numbers for 1, 10 and 70 people',
  intro: 'A vegetable garden keeps you healthy. Fields of staples keep you alive. This guide covers the step up from garden to farm: how much land, which crops carry the calories, how to keep the soil producing year after year, and how animals fit in.',
  chapters: [

  { id: 'land', icon: 'map', t: 'How much land, and what to plant on it',
    k: 'land area per person calories yield staples wheat potato maize beans hectares acres plan',
    q: 'One person needs about 770,000 kcal a year. On hand-worked land with average yields, plan about 1,500 m² of crops per person (about 0.15 ha, a third of an acre), half of it in calorie staples: potatoes, grain, maize, dry beans and pumpkins. Potatoes give the most food per square metre; grain stores the longest.',
    body: `
<h3>What a square metre can give (hand farming, no bought fertiliser)</h3>
<table><tr><th>Crop</th><th>Yield per m²</th><th>kcal per kg</th><th>kcal per m²</th><th>Stores</th></tr>
<tr><td>Potato</td><td>2 to 3 kg</td><td>770</td><td>1,500 to 2,300</td><td>4 to 8 months cool and dark</td></tr>
<tr><td>Sweet potato (warm areas)</td><td>1.5 to 2.5 kg</td><td>860</td><td>1,300 to 2,100</td><td>3 to 6 months</td></tr>
<tr><td>Maize (dry corn)</td><td>0.3 to 0.5 kg</td><td>3,600</td><td>1,100 to 1,800</td><td>Years, dry</td></tr>
<tr><td>Wheat</td><td>0.15 to 0.3 kg</td><td>3,400</td><td>500 to 1,000</td><td>Years, dry</td></tr>
<tr><td>Dry beans, peas</td><td>0.1 to 0.2 kg</td><td>3,400</td><td>340 to 680</td><td>Years, dry</td></tr>
<tr><td>Pumpkin (winter squash)</td><td>2 to 4 kg</td><td>260 to 400</td><td>600 to 1,400</td><td>3 to 9 months</td></tr>
<tr><td>Sunflower (for oil seed)</td><td>0.1 to 0.2 kg</td><td>5,800</td><td>600 to 1,100</td><td>A year</td></tr></table>
<p>First-year yields on new ground are often half of these. Plan for losses of 20 to 30% to pests, weather and storage, and keep seed back (wheat about 10% of the crop, potatoes about 10 to 15%).</p>
<h3>A plan per person (about 1,500 m²)</h3>
<table><tr><th>Area</th><th>Crop</th><th>Expect</th><th>kcal</th></tr>
<tr><td>200 m²</td><td>Potatoes</td><td>450 kg</td><td>350,000</td></tr>
<tr><td>400 m²</td><td>Wheat or other grain</td><td>80 kg</td><td>270,000</td></tr>
<tr><td>150 m²</td><td>Maize with pumpkins between</td><td>55 kg corn, 150 kg pumpkin</td><td>250,000</td></tr>
<tr><td>250 m²</td><td>Dry beans and peas</td><td>35 kg</td><td>120,000</td></tr>
<tr><td>200 m²</td><td>Vegetables and greens</td><td>Vitamins more than calories</td><td>50,000</td></tr>
<tr><td>300 m²</td><td>Resting under clover or lucerne, or green manure</td><td>Next year's fertility</td><td></td></tr></table>
<p>Total about 1,040,000 kcal before losses: enough for one person with a margin. Eggs, milk, meat, fruit, nuts and fish add protein, fat and safety.</p>
<h3>Choosing ground</h3>
<ul><li>Full sun, gentle slope, close to water and to where people live.</li>
<li>Deep soil: dig a hole 50 cm deep. Dark, crumbly and full of worms is good. Hard clay or pure sand needs years of compost.</li>
<li>Fence it before you plant. Kangaroos, rabbits, wallabies, deer, pigs and stock will take everything.</li>
<li>Old paddocks, sports ovals, parks and house yards are all possible. Avoid ground near old sheep dips, service stations, painted old buildings (lead) and industrial sites.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Growing salad and tomatoes while buying nothing in calories. Plant staples first.</li>
<li>Planting everything at once: stagger so it does not all ripen in one fortnight.</li>
<li>Eating the seed. Set seed aside first, labelled, before anyone is hungry.</li></ul>`,
    scale: { 1: '<p>One person: about 1,500 m² is a full-time job by hand. Start with 200 m² of potatoes and 100 m² of vegetables in year one, and grow from there.</p>',
      10: '<p>About 10: 1.5 hectares of crops. Needs 3 to 4 people most days, everyone at planting and harvest, and either a rotary hoe or walking tractor, or draught animals.</p>',
      70: '<p>Up to 70: about 10 hectares of crops plus grazing. This needs a tractor with fuel, or working animals, a farm lead, stored seed, and a granary. Split into fields of 1 to 2 hectares on a rotation.</p>' },
    src: 'FAO, crop yield and food composition data (FAOSTAT, INFOODS); Jeavons, How to Grow More Vegetables (yield ranges for hand cultivation); USDA FoodData Central (energy values); our own words' },

  { id: 'grain', icon: 'leaf', t: 'Grain by hand: sowing to flour',
    k: 'wheat oats barley rye grain sow broadcast harvest sickle scythe thresh winnow flail store mill flour',
    q: 'Sow wheat, oats or barley in autumn at about 10 to 15 g of seed per square metre onto a fine, weed-free seedbed and rake it in. Harvest when the grain is hard and the heads droop, dry the sheaves, thresh by beating, winnow in a breeze, and store bone dry in sealed, rat-proof containers.',
    body: `
<h3>Which grain</h3>
<table><tr><th>Grain</th><th>Suits</th><th>Notes</th></tr>
<tr><td>Wheat</td><td>Southern Australia, winter rain 300 mm or more</td><td>Best bread. Sow April to June.</td></tr>
<tr><td>Barley</td><td>Drier, saltier or poorer ground</td><td>Fast. Soups, animal feed, malt.</td></tr>
<tr><td>Oats</td><td>Cool, wet, acid soils</td><td>Needs hulling for people; excellent stock feed and hay.</td></tr>
<tr><td>Cereal rye</td><td>Sandy, cold, poor soil</td><td>Hardy. Heavy bread.</td></tr>
<tr><td>Maize</td><td>Warm season with summer water</td><td>Highest yield, easiest to harvest and shell by hand.</td></tr>
<tr><td>Sorghum, millet</td><td>Hot, dry summers</td><td>Drought hardy.</td></tr></table>
<p>Seed: feed-store whole wheat, oats and barley will usually grow (test 20 seeds on a wet cloth for a week: 16 or more sprouting is fine). Supermarket popcorn and dried whole peas often grow too. Hybrid maize seed will grow but its saved seed gives a mixed, weaker crop: seek open-pollinated types.</p>
<h3>Sowing</h3>
<ol><li>Clear weeds and dig or till 10 cm deep, 2 to 3 weeks ahead. Let weeds sprout, then hoe them off: a clean seedbed is half the crop.</li>
<li>Rake level. Broadcast seed by hand walking in strips: 10 to 15 g per m² (a level handful covers about 3 m²). Sow half walking one way and half crossways for even cover.</li>
<li>Rake in to 3 to 5 cm deep, or drag a branch over it. Keep birds off for a week if you can.</li></ol>
<h3>Harvest</h3>
<ul><li><b>When:</b> stalks golden, heads bent over, a grain bitten between the teeth cracks instead of denting. In southern Australia that is November to January for winter cereals.</li>
<li><b>Cut:</b> a sickle for small plots (grab a bunch, cut low), a scythe with a cradle for larger. A good scythe (Austrian pattern blades from Schröckenfux or Falci) cuts about 1,000 m² in a hard day.</li>
<li><b>Bind and stook:</b> tie into bundles the thickness of your thigh, stand 6 to 10 together heads up to dry for 1 to 2 weeks. Bring under cover if rain threatens.</li></ul>
<h3>Thresh and winnow</h3>
<ol><li>Lay sheaves on a clean tarp or hard floor. Beat the heads with a flail (two sticks joined by a leather strap), or beat bundles against the inside of a clean drum, or walk on them in clean boots.</li>
<li>Lift off the straw (keep it: bedding, mulch, thatch).</li>
<li>On a day with a steady breeze, pour the grain and chaff slowly from one bucket to another, or toss in a shallow basket. The chaff blows off. A box fan on a solar inverter does it in any weather.</li>
<li>Expect 2 to 4 kg of clean grain per hour of threshing by hand.</li></ol>
<h3>Dry and store</h3>
<ul><li>Spread 3 cm deep on tarps in sun for 2 to 3 days, bringing in at night. Dry enough when a grain shatters under a hammer instead of flattening.</li>
<li>Store in steel drums, food-grade buckets with lids or sealed bins, off the ground, away from walls. Mice and rats are the main thieves; weevils the next. Keep a cat.</li>
<li>Seal a drum airtight when full: insects die when they use up the oxygen. Add food-grade diatomaceous earth at about 1 g per kg mixed through to kill weevils.</li></ul>
<h3>Mill</h3>
<p>A hand mill with steel or stone burrs (Country Living, WonderMill Junior, Corona-type) grinds about 0.5 to 1 kg of flour in 10 minutes. With no mill: soak and boil whole grain as porridge, crack between two stones, or sprout it. Grind only what you need for the week: whole grain keeps for years, flour for months.</p>
<h3>Common mistakes</h3>
<ul><li>Sowing into weedy ground: the weeds win.</li>
<li>Harvesting late: ripe grain shatters and falls, and birds take it.</li>
<li>Storing damp. Mouldy grain can poison people and animals. If it smells musty, do not eat it.</li></ul>`,
    scale: { 1: '<p>One person: 400 m² of wheat gives about 80 kg, a loaf every second day. A sickle, a tarp, a bucket and a hand mill are enough.</p>',
      10: '<p>About 10: 4,000 m² of grain. Two scythes, a threshing floor, 8 to 10 sealed drums, and a hand mill fitted with a bicycle drive.</p>',
      70: '<p>Up to 70: about 3 hectares. Use a tractor and old header if any fuel exists, or teams of scythers with everyone stooking. Build a rat-proof granary on posts with metal collars.</p>' },
    src: 'Logsdon, Small-Scale Grain Raising (2nd ed., 2009), methods restated in our own words; NSW Department of Primary Industries, Winter crop variety sowing guide (sowing times and rates); FAO, Grain storage techniques (1994)' },

  { id: 'roots', icon: 'leaf', t: 'Potatoes and other roots: the most food for the work',
    k: 'potato seed potatoes hilling blight storage clamp sweet potato green solanine roots',
    q: 'Plant sprouted seed potatoes 10 cm deep, 30 cm apart, in rows 75 cm apart, after the last frost. Hill soil up around the stems twice. Dig 2 to 3 weeks after the tops die, cure a week in the dark, and store cool, dark and airy. Keep the best egg-sized tubers for seed. Never eat green or sprouting-bitter potatoes.',
    body: `
<h3>Planting</h3>
<ol><li><b>Seed:</b> egg-sized tubers with 2 to 3 short sprouts ("chitted" on a tray in light for 3 to 4 weeks). Large ones can be cut so each piece has 2 eyes: let the cut dry for 2 days. You need about 150 to 250 g of seed per m².</li>
<li><b>Ground:</b> loose, well composted, not limed (lime brings scab). Not where potatoes or tomatoes grew in the last 3 years.</li>
<li><b>Plant</b> 10 cm deep, 30 cm apart, rows 75 cm apart, after the last frost. In frost-free areas plant in autumn and late winter.</li>
<li><b>Hill:</b> when plants are 20 cm tall, draw soil up to leave just the top leaves. Repeat 3 weeks later. Tubers exposed to light turn green and poisonous.</li>
<li><b>Water</b> evenly, most of all when flowering: that is when tubers bulk.</li></ol>
<h3>Problems</h3>
<table><tr><th>You see</th><th>Cause</th><th>Do</th></tr>
<tr><td>Brown blotches on leaves spreading fast in humid weather, tops collapsing</td><td>Late blight</td><td>Cut and burn the tops at once, wait 2 weeks, then dig. Do not keep seed from that crop.</td></tr>
<tr><td>Holes and tunnels in tubers</td><td>Potato moth grubs, wireworm</td><td>Hill well so tubers stay covered; harvest promptly</td></tr>
<tr><td>Rough corky patches on skin</td><td>Scab</td><td>Still edible, peel. No lime, more compost.</td></tr>
<tr><td>Green skin</td><td>Light</td><td>Cut all green away deeply, or discard if bitter</td></tr></table>
<h3>Harvest and store</h3>
<ul><li>New potatoes can be stolen from under the plant from flowering on. For storage wait until the tops die, then 2 to 3 weeks more so the skins set.</li>
<li>Dig on a dry day. Leave on the soil an hour to dry, not longer.</li>
<li>Cure 7 to 10 days in the dark at room temperature: cuts heal.</li>
<li>Store at 4 to 10 °C in the dark, in crates, hessian sacks or slatted boxes, never plastic. A cellar, under a house on the south side, or a clamp.</li>
<li><b>A clamp:</b> on a dry spot lay 20 cm of straw, pile potatoes into a ridge up to 1 m high, cover with 20 cm of straw then 15 cm of soil, leaving a straw-filled vent at the top. Keeps 4 to 6 months in cool districts.</li>
<li>Check monthly and remove any that rot.</li></ul>
<h3>Other roots worth field space</h3>
<ul><li><b>Sweet potato:</b> warm areas. Grow from cuttings (slips) of the vine, 30 cm apart on ridges. Cure 10 days warm and humid, then store at 13 to 16 °C, never cold.</li>
<li><b>Jerusalem artichoke:</b> grows anywhere, impossible to kill, stores in the ground. Causes wind.</li>
<li><b>Carrot, parsnip, beetroot, swede, turnip:</b> sow direct, thin, store in boxes of damp sand.</li>
<li><b>Cassava and taro:</b> tropical north only. Cassava must be peeled and well cooked to remove its poison.</li></ul>`,
    scale: { 1: '<p>One person: 200 m² gives about 450 kg, more than a kilogram a day all year. Needs about 40 kg of seed potato.</p>',
      10: '<p>About 10: 2,000 m², about 400 kg of seed, and a cool dark store for 4 tonnes.</p>',
      70: '<p>Up to 70: about 1.5 hectares in two or three varieties to spread the blight risk, and several clamps or a root cellar.</p>' },
    src: 'Agriculture Victoria and Tasmanian Institute of Agriculture potato growing guides; FAO, Storage and processing of roots and tubers in the tropics (1998); our own words' },

  { id: 'rotation', icon: 'leaf', t: 'Keep the soil feeding you: rotation and fertility',
    k: 'crop rotation legumes green manure manure compost fertility nitrogen fallow humanure lime wood ash',
    q: 'Never grow the same crop family on the same ground two years running. Use a four-year rotation: potatoes with manure, then grain, then beans and peas, then a year under clover or grazing. Return everything: manure, compost, straw, ash. Without bought fertiliser, legumes and manure are your nitrogen.',
    body: `
<h3>A four-field rotation</h3>
<table><tr><th>Year</th><th>Field A</th><th>Field B</th><th>Field C</th><th>Field D</th></tr>
<tr><td>1</td><td>Potatoes, pumpkins, maize (manured)</td><td>Wheat, oats or barley</td><td>Beans and peas</td><td>Clover or lucerne, grazed or cut</td></tr>
<tr><td>2</td><td>Grain</td><td>Beans and peas</td><td>Clover</td><td>Potatoes (manured)</td></tr>
<tr><td>3</td><td>Beans and peas</td><td>Clover</td><td>Potatoes</td><td>Grain</td></tr>
<tr><td>4</td><td>Clover</td><td>Potatoes</td><td>Grain</td><td>Beans and peas</td></tr></table>
<p>Why it works: hungry crops follow the rested, manured year; legumes put nitrogen back; pests and diseases of one family starve before it returns.</p>
<h3>Where fertility comes from</h3>
<ul><li><b>Legumes:</b> clover, lucerne, peas, beans, vetch and lupins take nitrogen from the air. A good year of clover leaves enough for the next grain crop.</li>
<li><b>Animal manure:</b> compost it 3 to 6 months first, or spread fresh on ground that will not be harvested for 4 months. A cow gives about 8 tonnes a year, a horse 6, a sheep or goat 0.5, a hen 40 kg.</li>
<li><b>Compost:</b> everything that once lived. See Compost and worm farms.</li>
<li><b>Wood ash:</b> potassium and lime. A light dusting, about a handful per m² a year, not on potatoes.</li>
<li><b>Bone, ground or burned:</b> phosphorus, the nutrient Australian soils most lack.</li>
<li><b>Urine:</b> rich in nitrogen. Dilute 1 part to 10 of water and water the soil (not the leaves) of leafy and grain crops.</li>
<li><b>Human manure:</b> only after composting hot for at least a year in a separate heap, and then on fruit trees or grain, never on vegetables eaten raw. It carries diseases that kill.</li></ul>
<h3>Green manure</h3>
<p>Whenever ground would lie bare for 6 weeks or more, sow oats, mustard, vetch or broad beans thickly, and dig them in or cut and leave them as mulch just as they flower.</p>
<h3>Check your soil</h3>
<ul><li><b>Jar test:</b> a third of a jar of soil, fill with water, shake, stand a day. Sand settles first, silt next, clay on top. Roughly equal thirds is loam.</li>
<li><b>Acidity:</b> a Manutec soil pH kit from any hardware store does hundreds of tests. Most crops want 6 to 7. Below 5.5 add lime or wood ash; legumes will not fix nitrogen in acid soil.</li>
<li><b>Worms:</b> a spadeful with 10 or more worms is healthy.</li></ul>`,
    scale: { 1: '<p>One person: four beds or strips rotated the same way.</p>', 10: '<p>About 10: four fields of about 4,000 m² each, hens or goats on the resting field.</p>', 70: '<p>Up to 70: four or more fields of 2 to 3 hectares, stock grazed on the clover year, and a manure heap managed as carefully as the granary.</p>' },
    src: 'FAO, Soil fertility management guides; NSW DPI, pasture legumes and soil acidity primefacts; WHO, Guidelines for the safe use of wastewater, excreta and greywater (2006), volume 4; our own words' },

  { id: 'tools', icon: 'gear', t: 'Tools and power for field work',
    k: 'farm tools hoe scythe broadfork wheel hoe walking tractor rotary hoe plough draught animals oxen horse',
    q: 'By hand: a long-handled spade, digging fork, heavy chipping hoe, rake, wheel hoe, scythe and sickle, and a file to keep them sharp. One person with good hand tools manages about 1,000 to 2,000 m². A walking tractor or rotary hoe multiplies that by five while fuel lasts; an ox or horse does the same for ever on grass.',
    body: `
<h3>The hand kit</h3>
<table><tr><th>Tool</th><th>For</th><th>Notes</th></tr>
<tr><td>Long-handled round-mouth shovel and a digging spade (Cyclone, Spear &amp; Jackson)</td><td>Breaking ground, trenches</td><td>Long handles save your back</td></tr>
<tr><td>Digging fork, and a broadfork if you can make one</td><td>Loosening without turning</td><td>A broadfork does 100 m² an hour</td></tr>
<tr><td>Chipping hoe (heavy) and Dutch or stirrup hoe (light)</td><td>Weeding</td><td>Hoe weekly while weeds are tiny: 10 minutes instead of a day</td></tr>
<tr><td>Wheel hoe</td><td>Weeding between rows</td><td>The best labour saver that needs no fuel</td></tr>
<tr><td>Scythe, sickle, sharpening stone</td><td>Grain, hay, clearing</td><td>Hone every 5 minutes of cutting</td></tr>
<tr><td>Mattock and crowbar</td><td>Roots, rocks, post holes</td><td></td></tr>
<tr><td>Wheelbarrow or hand cart</td><td>Everything</td><td>Puncture-proof tyre</td></tr>
<tr><td>Mill file (Nicholson 250 mm) and oil</td><td>Sharpening</td><td>A sharp tool halves the work</td></tr></table>
<h3>Small engines while fuel lasts</h3>
<ul><li>A rotary hoe (Honda, Masport) or two-wheel walking tractor (BCS, Grillo; or the common Chinese diesel types) prepares 1,000 m² in a few hours on 2 to 4 litres of fuel.</li>
<li>Use engine power for breaking new ground and the main seedbed, where it saves the most labour. Do the weeding by hand.</li>
<li>Fuel making and keeping small engines alive: see SK Machines, Power &amp; Build.</li></ul>
<h3>Working animals</h3>
<ul><li><b>Cattle (oxen or steers):</b> slow, strong, cheap to feed on grass alone, and food at the end. Start training calves to lead and stand from a few weeks old. A pair ploughs about 0.2 hectares a day.</li>
<li><b>Horses:</b> faster, need better feed (grass plus about 2 to 4 kg of oats a day in work) and shoeing or hoof trimming every 6 to 8 weeks.</li>
<li><b>Donkeys:</b> carts and packs, hardy on poor feed.</li>
<li>Harness, yokes and simple ploughs can be made: SK Machines, Power &amp; Build covers the metal and timber work.</li></ul>`,
    scale: { 1: '<p>One person: hand tools and a wheel hoe.</p>', 10: '<p>About 10: two full hand kits, a wheel hoe, a rotary hoe with stored fuel, and start training a pair of steers.</p>', 70: '<p>Up to 70: a tractor for as long as fuel can be found or made, two or three working pairs of cattle or horses, and a tool store with a person responsible for sharpening and repair.</p>' },
    src: 'FAO, Draught animal power manual (1994); Tillers International training notes on oxen; our own words' },

  { id: 'stock', icon: 'leaf', t: 'Animals for a group: what to keep and how many',
    k: 'livestock numbers hens goats cow pigs sheep rabbits how many feed milk eggs meat per person',
    q: 'Start with hens: about 1.5 laying hens per person. Add dairy goats (2 goats per 4 to 6 people) or a house cow (one per 10 to 15 people), then a breeding pair of pigs or a small flock of sheep once you have spare feed. Never keep more animals than your own land can feed through the worst season.',
    body: `
<h3>What each animal gives and needs</h3>
<table><tr><th>Animal</th><th>Gives</th><th>Needs each day</th><th>Land</th></tr>
<tr><td>Laying hen</td><td>4 to 5 eggs a week for 2 to 3 years</td><td>110 to 130 g grain or pellets, less if ranging; water; a fox-proof house</td><td>10 m² of run each, or free range</td></tr>
<tr><td>Dairy goat</td><td>2 to 3 L milk a day for 8 to 10 months; kids for meat</td><td>3 to 4% of body weight in dry feed (about 2 kg of hay or browse), water, shelter from rain</td><td>About 0.1 to 0.2 ha of good browse</td></tr>
<tr><td>House cow (Jersey or similar)</td><td>10 to 20 L milk a day; a calf a year; manure</td><td>About 3% of body weight in dry feed (12 to 15 kg of hay equivalent), 50 to 100 L water</td><td>0.5 to 1 ha of good pasture, plus hay for winter</td></tr>
<tr><td>Sheep</td><td>Meat, wool (3 to 5 kg a year), skins</td><td>Grass; little care</td><td>5 to 10 ewes per ha on good pasture</td></tr>
<tr><td>Pig</td><td>60 to 80 kg of meat and fat at 6 to 8 months</td><td>2 to 3 kg of feed: scraps, whey, roots, grain</td><td>A strong pen or paddock to plough up</td></tr>
<tr><td>Meat rabbit</td><td>A doe gives 20 to 30 young a year, 1 kg of meat each</td><td>Greens, hay, a hutch out of the heat</td><td>Hutches only</td></tr>
<tr><td>Bees</td><td>10 to 40 kg honey a hive a year; pollination</td><td>Flowers, water, a little skill</td><td>None</td></tr></table>
<h3>Breeding calendar</h3>
<table><tr><th>Animal</th><th>Pregnancy</th><th>Young</th><th>First bred at</th></tr>
<tr><td>Cow</td><td>283 days (9 months)</td><td>1</td><td>15 months</td></tr>
<tr><td>Goat</td><td>150 days (5 months)</td><td>1 to 3</td><td>8 to 10 months, or 60% of adult weight</td></tr>
<tr><td>Sheep</td><td>147 days</td><td>1 to 2</td><td>8 to 18 months</td></tr>
<tr><td>Pig</td><td>114 days (3 months, 3 weeks, 3 days)</td><td>8 to 12</td><td>8 months</td></tr>
<tr><td>Horse</td><td>340 days</td><td>1</td><td>3 years</td></tr>
<tr><td>Rabbit</td><td>31 days</td><td>6 to 10</td><td>6 months</td></tr>
<tr><td>Hen (eggs under a broody)</td><td>21 days</td><td>Up to 12 eggs</td><td></td></tr>
<tr><td>Duck</td><td>28 days</td><td></td><td></td></tr></table>
<h3>Rules that keep animals alive</h3>
<ul><li>Clean water every day comes before feed.</li>
<li>Shade in summer, shelter from cold rain, dry ground to lie on.</li>
<li>Move grazing animals to fresh ground every few days to weeks: it breaks the worm cycle and rests the grass.</li>
<li>Lock poultry up every night. One fox takes the lot.</li>
<li>Store feed for the lean season: hay cut in late spring, grain, roots, pumpkins.</li>
<li>In normal times in Australia, livestock need a Property Identification Code and tags, and swill feeding of pigs (meat or food that touched meat) is illegal because it spreads disease. See The rules first.</li></ul>`,
    scale: { 1: '<p>One person: 3 to 4 hens, perhaps rabbits. A milking animal ties you down every day.</p>',
      10: '<p>About 10: 15 hens and a rooster, 3 to 4 dairy goats or one house cow with a calf, two pigs fattened on scraps each year, two bee hives.</p>',
      70: '<p>Up to 70: 100 hens in several flocks, 5 to 6 cows or 25 dairy goats, a breeding sow and boar, a flock of 30 to 50 sheep, working cattle, 6 to 10 hives. Needs a stock lead and about 30 hectares of grazing in good country, far more in dry.</p>' },
    src: 'NSW DPI and Agriculture Victoria livestock primefacts (feed requirements, gestation, stocking rates); FAO, small-scale poultry and dairy goat manuals; our own words' },

  { id: 'health', icon: 'heart', t: 'Animal health with no vet',
    k: 'vet animal sick temperature normal bloat worms birthing kidding calving lambing foot rot mastitis flystrike',
    q: 'Know normal: bright eyes, eating, chewing cud, normal droppings, with the herd. An animal standing alone, off its feed, is sick. Take its temperature, isolate it, give water and shade, and work through the common causes: worms, bloat, birthing trouble, feet, udder, flystrike, poisoning.',
    body: `
<h3>Normal values</h3>
<table><tr><th>Animal</th><th>Temperature °C (rectal)</th><th>Pulse a minute</th><th>Breaths a minute</th></tr>
<tr><td>Cattle</td><td>38.0 to 39.3</td><td>48 to 84</td><td>26 to 50</td></tr>
<tr><td>Sheep</td><td>38.3 to 39.9</td><td>70 to 80</td><td>16 to 34</td></tr>
<tr><td>Goat</td><td>38.5 to 39.7</td><td>70 to 80</td><td>15 to 30</td></tr>
<tr><td>Pig</td><td>38.7 to 39.8</td><td>70 to 120</td><td>32 to 58</td></tr>
<tr><td>Horse</td><td>37.2 to 38.3</td><td>28 to 44</td><td>10 to 24</td></tr>
<tr><td>Chicken</td><td>40.6 to 41.7</td><td></td><td></td></tr></table>
<h3>Common problems</h3>
<table><tr><th>You see</th><th>Likely</th><th>Do</th></tr>
<tr><td>Thin, pale inside the lower eyelid, bottle jaw, scouring (sheep, goats)</td><td>Worms</td><td>Move to clean pasture, drench if you have it (follow the label), feed well. Breed from the ones that stay healthy.</td></tr>
<tr><td>Left side swollen tight like a drum, distress, after lush clover or lucerne (cattle, sheep, goats)</td><td>Bloat</td><td>Emergency. Keep it walking, front feet uphill. Drench with 250 to 500 mL of vegetable oil for a cow (50 to 100 mL for a sheep or goat). Bloat oil if you have it.</td></tr>
<tr><td>Hot, hard, sore udder; clots in the milk</td><td>Mastitis</td><td>Milk out that quarter every 2 to 3 hours, warm cloths, massage. Discard the milk.</td></tr>
<tr><td>Limping, smell between the toes</td><td>Foot rot or scald</td><td>Trim the hoof back to clean horn, stand in zinc sulphate or copper sulphate solution, keep on dry ground.</td></tr>
<tr><td>Sheep twitching, biting at its rump, dark wet wool</td><td>Flystrike (maggots)</td><td>Clip the wool well back, pick and wash out every maggot, dress the wound, keep flies off. Check sheep daily in warm wet weather.</td></tr>
<tr><td>Hen fluffed up, tail down, not laying</td><td>Egg bound, mites, worms or illness</td><td>See Common chicken problems</td></tr>
<tr><td>Sudden death or staggering after access to new plants or the shed</td><td>Poisoning</td><td>Remove the rest from the paddock. Find the cause: lantana, oleander, bracken, lead paint, old batteries.</td></tr></table>
<h3>Birthing</h3>
<ul><li>Most births need no help. Watch from a distance. Normal: water bag, then two front feet with the nose resting on them, then the rest within an hour or so of hard straining.</li>
<li>Help if: hard straining for an hour (cow, 2 hours for a heifer; 30 minutes for a ewe or doe) with no progress, or you see only one leg, a tail, or a head with no feet.</li>
<li>To help: scrub your hands and arms, use plenty of clean lubricant (soapy water or cooking oil), find what is presented, gently push the young back a little between contractions to straighten a bent leg or head, then pull only with her contractions, out and down toward her hocks.</li>
<li>After: clear the nose and mouth, rub dry with straw, make sure it drinks the first milk (colostrum) within 2 hours. Dip the navel in iodine if you have it.</li>
<li>The afterbirth should pass within 12 hours. Do not pull it.</li></ul>
<h3>A basic animal kit</h3>
<p>Thermometer, hoof trimmers, iodine or Betadine, a drenching bottle, vegetable oil, salt, zinc or copper sulphate, clean rope, lubricant, old towels, wound spray, and a sharp knife.</p>`,
    scale: { 1: '<p>One person with a few hens or goats: learn normal by watching them every day.</p>', 10: '<p>About 10: one stock person checks every animal morning and night.</p>', 70: '<p>Up to 70: a stock lead and two helpers, a health record for every breeding animal, a quarantine pen for new and sick animals.</p>' },
    src: 'Merck Veterinary Manual (normal values); NSW DPI primefacts on bloat, flystrike, footrot and worm control; Agriculture Victoria calving and lambing guides; our own words' },

  { id: 'whole', icon: 'list', t: 'Using the whole animal',
    k: 'butcher carcass yield fat lard tallow bones hide offal blood nothing wasted',
    q: 'A slaughtered animal is far more than meat: fat for cooking, soap and candles, bones for stock and fertiliser, hide for leather, offal for the richest meals, sinew, horn and gut for tools and casings. Plan the day so every part has a person and a place to go before the animal is killed.',
    body: `
<h3>What to expect</h3>
<table><tr><th>Animal (live weight)</th><th>Carcass</th><th>Boneless meat</th><th>Also</th></tr>
<tr><td>Steer, 450 kg</td><td>about 250 kg</td><td>about 170 kg</td><td>25 to 40 kg fat, 35 kg hide, 50 kg bone</td></tr>
<tr><td>Pig, 100 kg</td><td>about 75 kg</td><td>about 55 kg</td><td>10 to 15 kg lard, head, trotters</td></tr>
<tr><td>Sheep or goat, 45 kg</td><td>about 21 kg</td><td>about 15 kg</td><td>Skin with wool or hair, 2 to 3 kg fat</td></tr>
<tr><td>Hen, 2 kg</td><td>about 1.4 kg</td><td></td><td>Feathers, feet and frame for stock</td></tr></table>
<h3>The parts and their uses</h3>
<ul><li><b>Liver, heart, kidneys, tongue:</b> eat within a day or two. Liver is the richest source of vitamin A and iron you have.</li>
<li><b>Fat:</b> render slowly in a pot with a little water, strain through cloth. Pig fat is lard, beef and sheep fat is tallow. Keeps for months sealed and cool. Soap and candles: SK Machines, Power &amp; Build.</li>
<li><b>Bones:</b> roast then simmer 12 hours for stock. Afterwards burn and crush them for phosphorus on the garden.</li>
<li><b>Blood:</b> catch it in a clean bowl with a little salt and stir: black pudding, or onto the compost.</li>
<li><b>Hide:</b> scrape, salt heavily (about a third of its weight in salt) and roll, or stretch and dry. Tanning: SK Machines, Power &amp; Build.</li>
<li><b>Intestines:</b> cleaned, turned and salted they are sausage casings.</li>
<li><b>Sinew, horn, hoof:</b> cord, handles, glue.</li>
<li><b>Stomach of a milk-fed calf or kid:</b> rennet for cheese.</li></ul>
<p>Humane killing and the butchering steps are in Killing an animal humanely and Plucking, gutting and butchering. Keeping the meat: Salting, curing and smoking.</p>
<p class="warn">Cool the carcass fast, keep flies off, and wash hands and knives often. Do not eat an animal that died sick or was found dead.</p>`,
    scale: { 1: '<p>One person: small animals only (hens, rabbits, a kid) unless you can preserve a large carcass the same day.</p>', 10: '<p>About 10: a pig or sheep feeds the group fresh for a week; salt or smoke the rest.</p>', 70: '<p>Up to 70: a steer is eaten fresh in under a week. Kill in the cool months, and have the salting, smoking and rendering teams ready.</p>' },
    src: 'Meat &amp; Livestock Australia carcass yield guides; FAO, Guidelines for slaughtering, meat cutting and further processing (1991); our own words' }
  ]
});
