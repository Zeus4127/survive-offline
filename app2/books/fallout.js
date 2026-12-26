/* fallout.js: Fallout and radiation (SK Pro, 17 Nov 2026). Our own words.
   Sources: US Ready.gov "Radiation Emergencies" (shelter, 24 hours, clothing 90%, food and water); US CDC radiation emergencies
   pages (decontamination, acute radiation syndrome); US FDA potassium iodide guidance 2001 (doses by age);
   FEMA "Planning Guidance for Response to a Nuclear Detonation" (shelter quality, the 7:10 rule of thumb);
   ARPANSA (Australia) radiation basics; IAEA Chernobyl farm countermeasures (potassium, lime, deep ploughing);
   C. Kearny, "Nuclear War Survival Skills", Oak Ridge National Laboratory (expedient shelter, water filtering, fallout meter). */
(function () {
  var G = window.Guide, C = [];

C.push(G.ch({ id: 'first', icon: 'alert', t: 'The first 10 minutes and the first 24 hours',
  k: 'nuclear bomb explosion blast flash fallout get inside stay inside shelter dust ash what to do',
  q: 'Get inside the nearest solid building within 10 minutes. Go to the basement or the middle of the building. Stay there for at least 24 hours. Take off outer clothes and wash. Fallout is dust: put walls and distance between you and it, and wait, because it weakens very quickly.',
  why: `<p>A nuclear explosion harms people in three ways: the blast and heat in the first seconds, the flash that can blind, and <b>fallout</b>, which is radioactive dust and ash that falls back to the ground downwind over the next minutes and hours. You cannot do much about the first two after the fact. Almost all the deaths you can still prevent come from fallout, and the way to prevent them is simple: get inside, stay inside.</p>
<p>Fallout radiation is strongest in the first hours and fades fast. A person who shelters well for the first day or two avoids most of the dose they would otherwise get. A person who tries to drive away through it often gets the worst of it, stuck in traffic in a thin metal car.</p>`,
  how: `<p>Fallout dust gives off gamma rays, which pass through thin materials but are stopped by mass: earth, concrete, brick, water, stacked books. The dust also gives off beta particles, which burn skin if the dust sits on you, and it is dangerous if you breathe or swallow it. So there are two jobs: keep heavy material between you and the dust outside, and keep the dust off you and out of you.</p>`,
  safety: [
    'Never look at the flash or fireball. If you see a bright flash, drop flat behind anything solid, face down, hands under you, and stay down for at least a minute: the blast wave can arrive many seconds after the flash.',
    'Do not go outside to look, to fetch children from school, or to drive away. Schools shelter children; arriving parents get exposed.',
    'Fallout can look like sand, ash or grit, or it can be too fine to see. No visible dust does not mean no fallout.'],
  stepsTitle: 'What to do, in order',
  steps: [
    ['Get inside, now', 'You have about 10 minutes or a little more before the heaviest fallout starts to arrive. Go into the nearest solid building. Brick or concrete is best. A house is far better than a car or the open.', 'Fallout takes time to fall from the cloud. Those minutes are for getting under cover, not for travelling.'],
    ['Go to the middle or go below ground', 'Basement, underground car park, or the centre of a large building on a middle floor, away from outside walls, windows and the roof.', 'Dust settles on the roof and on the ground outside. The more wall, floor and distance between you and those surfaces, the lower the dose.'],
    ['Close up the building', 'Shut windows, doors and fireplace dampers. Turn off fans, evaporative coolers and air conditioners that pull in outside air.', 'This keeps the dust out of the air you breathe.'],
    ['Clean yourself if you were outside after the blast', 'At the door, take off your outer layer and shoes, bag them and put the bag away from people. Wash with soap and water, or wipe exposed skin with a clean wet cloth. Blow your nose, wipe eyelids and ears.', 'Removing the outer layer of clothing removes up to 90% of the radioactive dust on you.'],
    ['Stay put for at least 24 hours', 'Stay in the most protected spot for the first 24 hours. Leave earlier only for an immediate danger such as fire, gas or a building about to collapse. Longer is better if you have water: see the next chapter for how fast it fades.', 'The first day carries most of the dose.'],
    ['Use what is inside', 'Food and drink that were inside a building are safe. Sealed containers from outside are safe once you wipe them down. Do not eat from the garden or drink uncovered water yet.', 'Fallout is on things, not in sealed things.'],
    ['Listen', 'A battery or wind-up radio is the best source of information. Mobile networks, internet and power may be out.', '']],
  mistakes: [
    'Driving to collect family. Each person shelters where they are, then you reunite later.',
    'Sheltering in a car, caravan, shed or tent: these stop almost nothing.',
    'Standing at the window to watch.',
    'Using hair conditioner when washing: it can bind dust to hair. Use shampoo or soap only.',
    'Leaving after a few hours because nothing seems to be happening. You cannot feel radiation.'],
  scale: { 1: '<p>Pick your shelter spot now, before you ever need it: the most solid building within a 5 minute walk of where you live and where you work. Keep 10 L of water, a radio and food for 3 days there or in a grab bag.</p>',
    10: '<p>Agree one rule in advance: everyone shelters where they are, nobody travels to regroup for 24 hours, then you meet at a named place. One person keeps time and a log of who is where.</p>',
    70: '<p>Choose the building with the most mass and the most interior space (a school block, hall with a brick core, basement car park). Plan about 1 square metre a person in the protected core, 3 L of drinking water a person a day, buckets with lids for toilets, and a doorway decontamination point with bags and wash water. Appoint a door keeper, a water keeper and a log keeper.</p>' },
  src: 'Ready.gov Radiation Emergencies; CDC Radiation Emergencies; FEMA Planning Guidance for Response to a Nuclear Detonation',
  see: [['Where in a building is safest', 'books.html#fallout/shelter'], ['Getting the dust off', 'books.html#fallout/decon'], ['Water and food after fallout', 'books.html#fallout/foodwater']] }));

C.push(G.ch({ id: 'shelter', icon: 'home', t: 'Shelter: where is safest and how long to stay',
  k: 'protection factor basement concrete brick shielding 7 10 rule seven ten decay how long stay inside expedient shelter earth',
  q: 'Mass and distance protect you. Best: underground or the core of a big concrete or brick building. Fallout weakens fast: for every 7 times longer since the blast, the radiation drops to about one tenth. After 2 days it is about 1% of what it was at 1 hour. Stay 24 hours at the very least, and several days to 2 weeks in heavy fallout if your supplies allow.',
  why: '<p>Where you sit out the first days decides most of your dose. A good spot can cut it to a hundredth or less; a poor one barely helps. Knowing how fast fallout fades also tells you when short trips outside become reasonable.</p>',
  how: `<p><b>Shielding:</b> gamma rays are weakened by every bit of mass they pass through. Roughly, each of these halves the radiation: about 6 cm of concrete, 9 cm of packed earth, 13 cm of water, or 30 cm of stacked books or timber. Ten such layers cut it to about a thousandth.</p>
<p><b>Distance:</b> the dust lies on the roof and on the ground outside. The further you are from both, the better. That is why the middle floors of a tall building and the centre of a wide one are good, and why the top floor and the rooms against outside walls are poor.</p>
<p><b>Time: the 7:10 rule of thumb.</b> For every sevenfold increase in time after the explosion, the radiation level from fallout falls by about ten times.</p>
<table><tr><th>Time after the blast</th><th>Radiation compared with 1 hour after</th></tr>
<tr><td>1 hour</td><td>100%</td></tr><tr><td>7 hours</td><td>about 10%</td></tr><tr><td>2 days (49 hours)</td><td>about 1%</td></tr><tr><td>2 weeks</td><td>about 0.1%</td></tr></table>
<p>This is a planning rule, not a measurement. It works for fallout from one explosion; fallout that keeps arriving, or from several explosions, will not follow it neatly.</p>`,
  more: `<section class="g-sec"><h3 class="g-h">Best to worst places</h3>
<table><tr><th>Place</th><th>How much it helps</th></tr>
<tr><td>Underground car park, basement of a large building, tunnel, mine</td><td>Excellent</td></tr>
<tr><td>Centre of a multi-storey concrete or brick building, middle floors</td><td>Very good</td></tr>
<tr><td>Basement or cellar of a house</td><td>Good</td></tr>
<tr><td>Centre room of a brick house, ground floor</td><td>Fair</td></tr>
<tr><td>Timber or fibro house, single storey</td><td>Poor, but far better than outside</td></tr>
<tr><td>Car, caravan, shed, tent</td><td>Almost none</td></tr></table>
<p>Most Australian houses have no basement. In a single-storey house, make an inner refuge: choose the room nearest the centre, with the fewest outside walls. Push heavy furniture against the walls on the outside-facing sides. Stack anything heavy around and over a sturdy table: filled water containers, books, bags of soil, bricks, boxes of tinned food. Sit under it. Every layer counts.</p></section>
<section class="g-sec"><h3 class="g-h">When can you go out?</h3>
<ul><li><b>First 24 hours:</b> do not go out except to escape an immediate danger.</li>
<li><b>Day 2 to day 3:</b> very short trips for something vital (water, a medical emergency, moving to a much better shelter), minutes not hours. Cover up, mask on, clean off on return.</li>
<li><b>After that:</b> lengthen trips gradually. Keep sleeping and spending most hours in the shelter for up to 2 weeks where fallout was heavy.</li>
<li>If you have any radiation instrument, use it and trust it over the rule of thumb. See <a href="books.html#fallout/measure">Measuring radiation</a>.</li></ul></section>`,
  mistakes: ['Choosing the room with the best view or the most comfort instead of the most mass.', 'Sheltering on the top floor under the roof.', 'Assuming rain has washed it away: rain can bring more down, and it concentrates fallout in gutters, drains and low spots.'],
  scale: { 1: '<p>A one-person refuge can be small: a space under a strong table ringed with filled water drums gives real protection and doubles as your water store.</p>',
    10: '<p>Rotate people so those with the least shielding (near the edge of the group) swap with those in the middle. Children and pregnant women get the best-shielded spots: their risk from the same dose is higher.</p>',
    70: '<p>Map the building before you need it. Mark the core zone, the toilet zone (buckets, lids, downwind room), the door decontamination point and the store. For short trips outside in the first days, send older adults rather than the young: the long-term cancer risk from a dose matters less at 60 than at 20.</p>' },
  src: 'FEMA Planning Guidance for Response to a Nuclear Detonation (shelter quality, 7:10 rule); Kearny, Nuclear War Survival Skills (halving thicknesses, expedient shelter)',
  manuals: [{ n: 'Nuclear War Survival Skills (Cresson Kearny)', code: 'Oak Ridge National Laboratory report ORNL-5037', lic: 'free', where: 'A US government research report with tested plans for expedient shelters, ventilation pumps and a home-made fallout meter. Look for it in the Rebuild Library app.' }] }));

C.push(G.ch({ id: 'decon', icon: 'drop', t: 'Getting fallout off people, pets and things',
  k: 'decontamination wash shower clothes bag dust pets wipe radioactive contamination clean',
  q: 'Outer clothes off and bagged at the door (removes up to 90%). Wash skin and hair with soap and water, no conditioner. Do not scrub hard or break the skin. Wipe down sealed food and gear with a damp cloth. Brush then wash pets.',
  why: '<p>Fallout dust on skin can cause burns over hours, and dust carried inside ends up being breathed or eaten. Cleaning it off is easy and uses things every house has. A contaminated person is not dangerous to help: you are not "catching" radiation from them, you are just avoiding their dust.</p>',
  need: { tools: ['Plastic bags or lidded bins for clothes', 'Soap or shampoo, water (even cold, even a bucket)', 'Clean cloths or paper towel', 'Clean clothes or blankets', 'Dust mask or a folded cloth over nose and mouth for the helper'], parts: [] },
  steps: [
    ['Stop at the door', 'Set up one way in. Keep an "outside" side and a "clean" side of the doorway.', 'So dust is not walked through the shelter.'],
    ['Take off the outer layer', 'Roll clothes outward and down, away from the face. Shoes off. Cut clothes off rather than pulling them over the head if they are dusty.', 'The outer layer carries most of the dust. Pulling it over your face puts dust in your nose and mouth.'],
    ['Bag it and move the bag away', 'Seal the bag and put it outside the shelter area or in a far corner, away from people and food.', ''],
    ['Wash', 'Shower or wash from the top down with soap and lukewarm water. Wash hair with shampoo or soap. No conditioner. Do not scratch or scrub hard. Keep cuts covered while washing.', 'Broken skin lets material into the body. Conditioner binds dust to hair.'],
    ['No water to spare?', 'Wipe exposed skin, hands and face with a wet cloth or baby wipes, folding to a clean face each wipe. Blow your nose. Wipe eyelids, eyelashes and ears. Bag the cloths.', 'Household surface-cleaning wipes are not for skin. Hand sanitiser does nothing against fallout.'],
    ['Dress in clean clothes', 'Anything that was in a closed drawer or cupboard is clean.', ''],
    ['Pets and animals', 'Gently brush the coat (outside or at the doorway), then wash with soap and water. Wash your hands after.', '']],
  check: ['No visible dust or grit on skin, in hair or in skin folds.', 'Bagged clothing is away from people.', 'With an instrument: readings near the person are no higher than the room background.'],
  mistakes: ['Shaking out clothes or blankets indoors.', 'Eating, drinking or smoking before washing hands and face.', 'Throwing wash water where people walk or where it runs into your water supply. Tip it into a drain or a soak hole well away.'],
  scale: { 1: '<p>Keep a "door kit" ready: 5 bin bags, a bar of soap, a towel, a change of clothes, a 10 L container of water.</p>',
    10: '<p>One person runs the door for each arrival, wearing a mask and gloves, and washes last.</p>',
    70: '<p>Run a line: undress and bag, wash, check, dress, enter. Two helpers each side. Plan 5 to 10 L of water a person for a bucket wash. Mark the dirty side with tape or rope so nobody wanders through.</p>' },
  src: 'Ready.gov Radiation Emergencies; CDC "How to Self-Decontaminate after a Radiation Emergency"' }));

C.push(G.ch({ id: 'foodwater', icon: 'drop', t: 'Water and food after fallout',
  k: 'contaminated water food fallout rainwater tank downpipe filter boil milk iodine garden vegetables livestock wash peel',
  q: 'Sealed and covered is safe. Fallout is dust that sits on top of things: keep it out, wash it off, peel it off, filter it out. Boiling and bleach kill germs but do nothing to fallout. Disconnect tank downpipes before fallout arrives if you can. Water from deep bores, covered tanks and inside pipes and hot water systems is the best choice.',
  why: '<p>After the first days, the main way radiation reaches people is through what they eat and drink. Most of that is avoidable with ordinary care, because in the early weeks the radioactive material is mostly particles on surfaces, not something inside sealed or covered food and water.</p>',
  how: `<p>Fallout particles are like fine sand or ash. They fall onto roofs, open water, leaves and soil. Three things follow from that:</p>
<ul><li>Anything <b>covered or sealed</b> when the dust fell is clean inside: tins, jars, packets, bottled water, covered tanks, water in the pipes of a closed-up building, food in a closed fridge or cupboard.</li>
<li>Anything <b>open</b> has dust on it: dams, uncovered tanks, garden vegetables, washing on the line.</li>
<li>Particles can be <b>removed</b>: settled, filtered, washed or peeled away. What cannot be removed that way is the small part that dissolves in water, which is why you choose the cleanest source first.</li></ul>
<p><b>Boiling does not remove radioactive material, and neither does bleach.</b> You still need them for germs (see <a href="books.html#water/treat">Make water safe to drink</a>), but do the fallout step first.</p>`,
  more: `<section class="g-sec"><h3 class="g-h">Water: best source first</h3>
<ol><li><b>Stored water</b> that was sealed or indoors.</li>
<li><b>Water already in the building:</b> the hot water system (turn off power or gas first), toilet cisterns (not the bowl), and the pipes. Close the mains tap at the meter early so dirty water cannot be drawn in.</li>
<li><b>Deep bores and covered wells.</b> Water that has passed down through soil is naturally filtered.</li>
<li><b>Covered rainwater tanks</b> whose inlet was disconnected before the fallout. If the downpipes were connected, fallout from the roof has washed in: let the tank settle for several days and draw from the tap, which sits above the sludge, not from the bottom. Do not stir it.</li>
<li><b>Open water</b> (dams, creeks) is the last choice. Use the earth filter below.</li></ol>
<p><b>Before fallout arrives, if you get warning:</b> disconnect or divert the downpipes to every tank, cover open tanks and troughs with tarps, and fill every clean container indoors.</p>
<p><b>After fallout:</b> before you reconnect a roof to a tank, wait for at least one good rain to wash the roof and gutters to waste, then clean out the gutters (mask, gloves, bag the sludge and bury it away from the house and garden).</p></section>
<section class="g-sec"><h3 class="g-h">An earth filter for fallout</h3>
<p>Tests at Oak Ridge National Laboratory found that filtering water through ordinary clay-bearing soil removed almost all fallout particles and most of the dissolved radioactive material as well, far better than cloth or sand filters or boiling.</p>
<ol><li>Take a bucket or drum and punch about a dozen small holes in the bottom.</li>
<li>Put in 4 to 5 cm of washed gravel or small stones, and cover it with one layer of clean cloth cut a little wider than the bucket.</li>
<li>Dig soil from at least 10 cm below the ground surface (so it has no fallout on it). Clay soil or loam is right; pure sand is not. Crumble it and pack it in gently, 15 to 20 cm deep, pressing it against the sides so water cannot run down the edge.</li>
<li>Lay a cloth on top so pouring does not dig a hole. Stand the bucket over a clean container.</li>
<li>Pour the water in slowly. It should come through at about a litre every 10 minutes. Throw away the first few litres.</li>
<li>Change the soil after about 50 litres. Then disinfect the filtered water for germs by boiling or bleach.</li></ol></section>
<section class="g-sec"><h3 class="g-h">Food</h3>
<ul><li><b>Packaged food:</b> wipe or rinse the outside before opening, then it is fine. Wash your hands first.</li>
<li><b>Garden and field crops that were growing when the dust fell:</b> wash well, then peel. Throw away outer leaves of cabbage and lettuce. Root crops are protected by the soil: wash, then peel. Leafy greens with rough leaves hold the most dust and are the last choice in the first weeks.</li>
<li><b>Grain in a closed silo or in sealed bags</b> is clean.</li>
<li><b>Milk:</b> for the first weeks, radioactive iodine passes quickly from pasture into milk, and children are the most at risk. Iodine-131 loses half its strength every 8 days, so it is nearly gone after about 2 months. Until then, give children stored or powdered milk, and turn fresh milk into cheese, butter or powder to be eaten later. Keeping milking animals under cover on stored feed and clean water avoids the problem.</li>
<li><b>Eggs and meat</b> from animals kept under cover on stored feed are fine. Animals that grazed open pasture: avoid the thyroid, liver, kidneys and bones in the first months; muscle meat is the safest part.</li>
<li><b>Fish</b> from large, deep or flowing water are less affected than fish from small ponds and dams.</li></ul></section>`,
  mistakes: ['Thinking boiled water is now free of fallout.', 'Drawing water from the bottom of a tank or stirring it up.', 'Feeding children fresh milk from grazing animals in the first weeks.', 'Bringing dusty vegetables into the kitchen and washing them in the sink you prepare food in. Wash them outside first.'],
  scale: { 1: '<p>10 L of sealed water covers the first 3 days of sheltering. A house hot water system (often 125 to 315 L) is weeks of drinking water for one person.</p>',
    10: '<p>Drinking and cooking need about 30 to 40 L a day in total. One 200 L drum earth filter, run by one person, keeps up with that easily. Give one person the job of water keeper.</p>',
    70: '<p>You need about 250 L a day for drinking and cooking alone, and more like 1,000 L with basic washing. Find the bore or the biggest covered tank in walking distance on day one of planning, not on the day you run out. Run two or three drum filters side by side and change the soil on a schedule written on the drum.</p>' },
  src: 'Ready.gov Radiation Emergencies (food and water); Kearny, Nuclear War Survival Skills, chapter on water (earth filter tests at ORNL); IAEA guidance on agricultural countermeasures after Chernobyl (milk, iodine-131)',
  see: [['Make water safe to drink (germs)', 'books.html#water/treat'], ['Rainwater tanks', 'books.html#water/rain'], ['Growing food on land that had fallout', 'books.html#fallout/land']] }));

C.push(G.ch({ id: 'ki', icon: 'cross', t: 'Iodine tablets (potassium iodide, KI)',
  k: 'potassium iodide KI iodine tablets thyroid dose children adults radioactive iodine iosat thyrosafe',
  q: 'KI protects one organ, the thyroid, from one thing, radioactive iodine. It is not an anti-radiation pill. Adults 130 mg, children 3 to 12 years 65 mg, 1 month to 3 years 32 mg, newborns 16 mg, once a day, only while exposure continues. It matters most for babies, children, teenagers, and pregnant or breastfeeding women. Sheltering protects you far more than tablets do.',
  why: '<p>A nuclear explosion or a reactor accident releases radioactive iodine. The thyroid gland in your neck soaks up iodine of any kind. If it takes up the radioactive kind, the dose to that small gland is high and the risk of thyroid cancer years later rises, most of all in children. A dose of ordinary, stable iodine taken at the right time fills the thyroid so it takes up little of the radioactive kind.</p>',
  how: '<p>KI works for about 24 hours a dose. It works best taken shortly before or just after exposure starts; taken 3 to 4 hours after, it still helps but less. It does nothing against radiation coming from outside your body, and nothing against any other radioactive material such as caesium or strontium.</p>',
  more: `<section class="g-sec"><h3 class="g-h">Dose (US FDA guidance)</h3>
<table><tr><th>Who</th><th>Dose of KI</th><th>130 mg tablets</th><th>65 mg tablets</th></tr>
<tr><td>Adults over 18, including pregnant and breastfeeding women</td><td>130 mg</td><td>1</td><td>2</td></tr>
<tr><td>12 to 18 years, 70 kg or more</td><td>130 mg</td><td>1</td><td>2</td></tr>
<tr><td>12 to 18 years, under 70 kg</td><td>65 mg</td><td>half</td><td>1</td></tr>
<tr><td>3 to 12 years</td><td>65 mg</td><td>half</td><td>1</td></tr>
<tr><td>1 month to 3 years</td><td>32 mg</td><td>quarter</td><td>half</td></tr>
<tr><td>Birth to 1 month</td><td>16 mg</td><td>one eighth</td><td>quarter</td></tr></table>
<ul><li>One dose a day. Keep going only while people are still being exposed to radioactive iodine (breathing it or eating and drinking contaminated food and milk), and stop when you have left the area or the supply is clean.</li>
<li>Pregnant and breastfeeding women and newborns should have as few repeat doses as possible: leaving the area or using clean food is the better protection. A newborn given KI should have thyroid function checked by a doctor when that is possible.</li>
<li>For small children, crush the part-tablet and mix it into milk, juice or something sweet. It tastes salty and bitter.</li>
<li>People over 40 have a low risk of thyroid cancer from radioactive iodine and get the least benefit. If tablets are short, they go to the children first.</li></ul>
<div class="warn"><b>Do not take KI</b> if you are allergic to iodine, or have dermatitis herpetiformis or hypocomplementemic vasculitis. People with thyroid disease should take it only on medical advice.</div>
<div class="danger"><b>These are not substitutes:</b> iodised table salt (you would need a poisonous amount of salt), iodine antiseptic such as Betadine or tincture of iodine (do not drink it), seaweed tablets, or water-purifying iodine tablets.</div></section>`,
  scale: { 1: '<p>One strip of 130 mg tablets covers one adult for the period that matters. Keep them dry and sealed, and replace them by the printed date.</p>',
    10: '<p>Write each person\'s dose on a card kept with the tablets, so nobody has to work it out under stress.</p>',
    70: '<p>Keep a list by age group. With limited tablets the order is: babies and children, teenagers, pregnant and breastfeeding women, adults under 40, then everyone else.</p>' },
  src: 'US FDA, "Potassium Iodide as a Thyroid Blocking Agent in Radiation Emergencies" (2001) and FDA KI FAQ; New York State Department of Health KI information; WHO, "Iodine thyroid blocking" (2017)' }));

C.push(G.ch({ id: 'sick', icon: 'pulse', t: 'Radiation sickness: recognising it and caring for it',
  k: 'acute radiation syndrome ARS vomiting nausea dose gray sievert hair loss bleeding infection burns care',
  q: 'The sooner vomiting starts after exposure, the bigger the dose. Vomiting within an hour or two is serious; none in the first day means a low dose. Radiation sickness is not catching. Care is the same as for any badly run-down patient: clean water and rehydration, clean food, prevent infection, rest. Many people with moderate doses recover with good basic nursing.',
  why: '<p>After fallout, many people will be frightened, exhausted and nauseous from stress alone. A few will have real radiation sickness. Telling them apart helps you put care where it is needed and calm people who are well.</p>',
  how: `<p>A large dose over a short time damages the cells that divide fastest: the bone marrow (which makes blood cells that fight infection and stop bleeding), the lining of the gut, and the skin. Illness comes in stages:</p>
<ol><li><b>First signs</b> (minutes to 2 days): nausea, vomiting, tiredness, sometimes diarrhoea.</li>
<li><b>Feeling better</b> (days to a few weeks): the person may seem to recover.</li>
<li><b>Illness</b>: infections, bleeding gums and bruising, diarrhoea, hair loss, weakness, as blood cell counts fall.</li>
<li><b>Recovery or death</b> over weeks to months.</li></ol>`,
  more: `<section class="g-sec"><h3 class="g-h">Reading the signs</h3>
<table><tr><th>What you see</th><th>What it suggests</th></tr>
<tr><td>No vomiting in the first 24 hours</td><td>Low dose. Serious illness unlikely.</td></tr>
<tr><td>Vomiting starting more than 4 hours after exposure</td><td>Mild. Recovery expected with rest and fluids.</td></tr>
<tr><td>Vomiting starting 1 to 4 hours after</td><td>Moderate to serious. Needs careful nursing for several weeks; many recover.</td></tr>
<tr><td>Vomiting within 1 hour, with diarrhoea, fever, confusion or collapse</td><td>Very high dose. Outlook is poor without hospital care. Give comfort care.</td></tr></table>
<p>Hair falling out after about 2 weeks, and bleeding gums or pinpoint red spots on the skin, are signs of a significant dose.</p>
<p class="g-small">Doctors measure dose in gray (Gy). Mild symptoms can begin at around 0.7 Gy. Without medical care, about half of people who receive a whole-body dose of roughly 2.5 to 5 Gy over a short time die within 60 days; good supportive care raises the survival rate.</p></section>
<section class="g-sec"><h3 class="g-h">Care without a hospital</h3>
<ul><li><b>Decontaminate first</b> if not already done.</li>
<li><b>Fluids:</b> small, frequent sips of oral rehydration solution. See <a href="books.html#medicine/gastro">Gastro and dehydration</a> for the recipe.</li>
<li><b>Prevent infection:</b> this is what kills. Keep the person clean, in a clean space, away from anyone with a cough, cold or stomach bug. Carers wash hands every time. Clean and cover every wound. Boil their drinking water. Cooked food only, no raw salads or unpeeled fruit.</li>
<li><b>Mouth care:</b> soft toothbrush, salt-water rinses.</li>
<li><b>Skin burns from dust (beta burns):</b> appear days later as redness and blisters. Treat as burns: clean, cover, keep clean.</li>
<li><b>Food:</b> light, easy food as soon as they can keep it down.</li>
<li><b>Rest</b> for weeks. No heavy work until strength returns.</li>
<li><b>Antibiotics,</b> if you have them and someone trained to use them, for fever or infected wounds.</li>
<li>Avoid aspirin and ibuprofen in someone who is bleeding or bruising: they make bleeding worse. Paracetamol is the safer choice for pain and fever.</li></ul>
<p>A person with radiation sickness is <b>not radioactive</b> once the dust is washed off, and nobody can catch it from them.</p></section>`,
  scale: { 1: '<p>If you are alone and vomiting early, set up everything within reach while you still feel able: water, rehydration mix, bucket, food, a clean bed. You may feel better for a few days and then get worse.</p>',
    10: '<p>Name one carer for each sick person and keep sick people apart from anyone with an infection.</p>',
    70: '<p>Set aside a clean sick room. Keep a simple record for each person: time of first vomiting, temperature, fluids in. Put your best nursing effort into the middle group (vomiting at 1 to 4 hours): they are the ones good care saves.</p>' },
  src: 'US CDC, "Acute Radiation Syndrome: A Fact Sheet for Clinicians"; US Department of Health REMM (Radiation Emergency Medical Management); ANZCOR for general first aid',
  see: [['Infection and sepsis', 'books.html#medicine/infection'], ['Burns', 'books.html#medicine/burns'], ['Medicine without hospitals', 'books.html#austere']] }));

C.push(G.ch({ id: 'measure', icon: 'target', t: 'Measuring radiation with and without instruments',
  k: 'geiger counter dosimeter survey meter kearny fallout meter KFM microsieverts sievert roentgen units readings background',
  q: 'With no instrument, use time: shelter 24 hours minimum, longer where fallout was heavy, and lengthen trips outside gradually over 2 weeks. With an instrument, measure outside the door and compare over days: the falling trend tells you more than any single number.',
  why: '<p>You cannot see, smell or feel radiation. An instrument turns guesswork into a number, tells you which room is best, and tells you when it is reasonable to go out. Without one, the time rules still keep you safe; they are just more cautious than you may need.</p>',
  how: `<p><b>Units:</b> dose to a person is measured in sieverts (Sv). Most meters read dose rate in microsieverts per hour (µSv/h) or millisieverts per hour (mSv/h). 1,000 µSv = 1 mSv; 1,000 mSv = 1 Sv. Older American instruments use roentgens and rem: for this purpose, 1 R is about 1 rem, which is 10 mSv.</p>
<table><tr><th>Reading</th><th>What it means</th></tr>
<tr><td>0.1 to 0.3 µSv/h</td><td>Normal background in most of Australia</td></tr>
<tr><td>Up to about 10 µSv/h</td><td>Raised. Fine for normal activity for days to weeks; keep an eye on the trend.</td></tr>
<tr><td>Around 100 µSv/h (0.1 mSv/h)</td><td>Limit time outside to what is needed.</td></tr>
<tr><td>1 mSv/h and above</td><td>Short essential trips only.</td></tr>
<tr><td>100 mSv/h (0.1 Sv/h) and above</td><td>Dangerous. Stay in the best shelter. A few hours in this causes radiation sickness.</td></tr></table>
<p class="g-small">For scale: emergency workers are usually limited to 100 mSv in total for life-saving work, and sickness begins at several hundred mSv received quickly.</p>`,
  more: `<section class="g-sec"><h3 class="g-h">Instruments you might find</h3>
<ul><li><b>Geiger counters and "radiation detectors"</b> sold to the public (GQ GMC series, Radiacode, Radex, SOEKS): good for low levels, for finding contaminated objects, and for checking food and water containers. Many <b>overload</b> in heavy fallout and can read low or zero when the real level is very high. If a meter that was climbing suddenly drops as you move toward the outside, back away.</li>
<li><b>Survey meters</b> from mines departments, hospitals (nuclear medicine), universities, fire brigade hazmat units and industrial radiography firms: built for higher levels. Look for the calibration sticker and a range switch.</li>
<li><b>Personal dosimeters</b> (pen-style or electronic): show the total dose the wearer has received. Ideal for whoever goes outside.</li>
<li><b>Hospital, laboratory and mining sites</b> often have a radiation safety officer's cupboard with meters and manuals.</li></ul></section>
<section class="g-sec"><h3 class="g-h">No instrument at all</h3>
<p>Oak Ridge National Laboratory designed and tested a fallout meter that a family can build from a tin can, aluminium foil, fishing line and a drying agent (the Kearny Fallout Meter). It needs no battery and reads the high levels that matter in fallout. The full plans, with the printed scale you must copy exactly, are in "Nuclear War Survival Skills". Build it from the real plans, not from memory.</p></section>
<section class="g-sec"><h3 class="g-h">How to use any meter well</h3>
<ol><li>Take a reading in the shelter and one just inside the outer door at the same times each day. Write them down.</li>
<li>Compare rooms to find the lowest reading. Sleep there.</li>
<li>Keep the meter in a plastic bag so dust on it does not give false readings; change the bag when it gets dirty.</li>
<li>Check objects by holding the meter close and comparing with the reading a metre away.</li></ol></section>`,
  scale: { 1: '<p>One small Geiger counter with spare batteries, kept in a bag, is enough.</p>',
    10: '<p>One meter for the shelter and a dosimeter for whoever goes out. Keep a log on the wall.</p>',
    70: '<p>Give one person the job of radiation monitor. They keep the log, set the daily time limit for outside work and share it out so no one person takes all the dose.</p>' },
  src: 'ARPANSA (units and background levels in Australia); Kearny, Nuclear War Survival Skills (Kearny Fallout Meter, ORNL-5040); IAEA guidance values for emergency workers',
  manuals: [{ n: 'Nuclear War Survival Skills', code: 'ORNL-5037; fallout meter plans ORNL-5040', lic: 'free', where: 'Oak Ridge National Laboratory. Look for it in the Rebuild Library app.' }] }));

C.push(G.ch({ id: 'land', icon: 'leaf', t: 'Living and growing food on land that had fallout',
  k: 'caesium cesium strontium soil contamination farming garden potassium lime plough topsoil mushrooms game long term half life chernobyl',
  q: 'After the first months, two long-lived materials matter: caesium-137 and strontium-90 (both lose half their strength in about 30 years). They sit in the top few centimetres of soil. Reduce what gets into food by removing or burying that top layer, feeding the soil potassium and lime, choosing crops that take up less, and going easy on wild mushrooms, berries and game.',
  why: '<p>The short-lived materials that make the first weeks dangerous fade away. What is left is a low, long-lasting contamination of soil. In most places that had light or moderate fallout, people can live and farm with sensible habits. The experience of farms around Chernobyl gives well-tested methods.</p>',
  how: `<p>Plants cannot tell caesium from potassium, or strontium from calcium: they are chemically alike. If the soil is short of potassium, plants pull in more caesium; if it is short of calcium, they take more strontium. Feed the soil plenty of the real thing and the plants take up much less of the radioactive look-alike.</p>
<p>Caesium binds tightly to clay, so clay soils pass less of it to crops than sandy or peaty soils do. Caesium in the body spreads through muscle and leaves over a few months. Strontium goes to bone and stays, which is why it matters most for growing children.</p>`,
  more: `<section class="g-sec"><h3 class="g-h">What to do with a garden or paddock</h3>
<ul><li><b>Small gardens:</b> skim off the top 5 cm of soil, mulch and leaf litter, and bury it in a pit away from the garden and any water supply. Wear a mask and damp the soil down first so you do not raise dust. This removes most of the contamination in one job.</li>
<li><b>Paddocks:</b> one deep ploughing that turns the top layer under, below the main root depth (30 cm or more), cuts uptake a lot. Do it once; repeated shallow cultivation just mixes it through.</li>
<li><b>Potassium:</b> wood ash is rich in it. Spread ash from clean firewood, or use potash fertiliser if you find it.</li>
<li><b>Lime:</b> agricultural lime, crushed limestone or burnt shell raises calcium and cuts strontium uptake.</li>
<li><b>Compost and manure</b> from clean sources add organic matter and help too.</li>
<li><b>Raised beds</b> filled with soil dug from below 20 cm, or from under a building, are clean from the start.</li></ul></section>
<section class="g-sec"><h3 class="g-h">Choosing what to grow and eat</h3>
<table><tr><th>Lower uptake (better)</th><th>Higher uptake (take care)</th></tr>
<tr><td>Grain (wheat, maize, rice), potatoes and root crops (peeled), fruit from trees, tomatoes, pumpkins, beans and peas grown in limed, fed soil</td><td>Leafy greens, brassicas on poor soil, herbs, wild mushrooms, wild berries, lichen, and game that eats them</td></tr></table>
<ul><li><b>Wild mushrooms</b> concentrate caesium more than any other food. In contaminated country, leave them.</li>
<li><b>Game and feral animals</b> (pigs, deer, rabbits, kangaroo) carry what the land carries. Muscle meat only; soaking meat in brine and discarding the brine removes a good part of the caesium.</li>
<li><b>Livestock:</b> clean feed for the last few weeks before slaughter lowers caesium in the meat. Milk carries both caesium and strontium: butter, cream and cheese carry much less than the whey and skim.</li>
<li><b>Peel, wash, trim</b> everything. Milling grain to white flour removes more than wholemeal does.</li>
<li><b>Children and pregnant women</b> get the cleanest food.</li></ul></section>
<section class="g-sec"><h3 class="g-h">Around the home</h3>
<ul><li>Fallout collects where water carries it: under downpipes, in gutters, at the drip line of roofs, in drains and low corners. Dig these spots out and bury the soil.</li>
<li>Hose down roofs and paving toward a soak-away, not toward the garden.</li>
<li>Do not burn contaminated leaf litter or timber in a cooking fire: the ash concentrates it. Firewood cut later from inside a log is fine.</li>
<li>Keep dust down: damp-mop rather than sweep, shoes off at the door.</li></ul></section>`,
  scale: { 1: '<p>A few raised beds of deep-dug soil plus peeled root crops and tinned stores is the simplest safe start.</p>',
    10: '<p>Skim and bury the topsoil of a shared plot of about 500 square metres: a few days of work for the group, and it removes most of the problem for years.</p>',
    70: '<p>Feeding 70 needs hectares, which means ploughing, not skimming. Deep plough once, lime and ash heavily, grow grain and potatoes first, and keep dairy animals on fodder from the treated paddocks. Keep a map of which paddocks were treated and when.</p>' },
  src: 'IAEA Technical Reports Series No. 363 and No. 472 (agricultural countermeasures and transfer of radionuclides to food); UN Chernobyl Forum reports; ARPANSA',
  see: [['Soil without bought fertiliser', 'books.html#thrive/soil'], ['Grow food', 'books.html#grow']] }));

  Book.add({ id: 'fallout', title: 'Fallout and radiation', icon: 'alert', sub: 'Nuclear emergencies',
    tile: 'What to do in the first minutes and days, where to shelter, cleaning off fallout, safe water and food, iodine tablets, radiation sickness, and farming afterwards.',
    intro: 'This guide is for a world where a nuclear weapon or a reactor accident has spread radioactive fallout, and where there may be no government advice to wait for. It follows the published guidance of emergency agencies and radiation scientists, in plain words. The short version: fallout is dust, it is deadly for days and a manageable nuisance for years, and almost everything that protects you is ordinary: walls, time, soap, clean water and care with food.',
    scale: { 1: '<p>One person needs a chosen shelter spot, 10 L of water, 3 days of food, a radio and a door kit.</p>', 10: '<p>A small group needs one agreed rule (shelter where you are, regroup after 24 hours), a water keeper and a door keeper.</p>', 70: '<p>A large group needs a mapped building, assigned roles, a sick room, a radiation log and a plan for water by the hundred litres.</p>' },
    chapters: C });
})();
