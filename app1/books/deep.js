/* deep.js (SK Pro, 18 Nov 2026): new guide for SK Survive & Hunt: "Survival in depth".
   The emergency cards and short guides tell you what to do in the first minutes. These chapters are the full skill:
   fire, shelter, water, finding your way, and first aid when help is days away or not coming.
   Written in our own words. First aid follows ANZCOR guidelines. Sources named per chapter. */
Book.add({
  id: 'deep', title: 'Survival in depth', icon: 'flame',
  sub: 'Fire, shelter, water, finding your way, and first aid when help is days away',
  intro: 'The cards give you the first minutes. These chapters give you the whole skill, with the amounts, the order, the common ways it goes wrong, and what changes for one person, a small group and a large one.',
  chapters: [

  { id: 'fire', icon: 'flame', t: 'Fire in any weather: the full skill',
    k: 'fire lighting tinder kindling wet weather ferro rod bow drill fire lay keep fire overnight carry fire cooking coals safety',
    q: 'Fire fails for three reasons: not enough fine dry tinder, too little small kindling, and smothering it with big wood too soon. Gather three times more of each size than you think before you strike a light. In the wet, the dry wood is inside dead standing branches: split them.',
    body: `
<h3>What fire needs</h3>
<p>Heat, fuel and air. A match gives a few seconds of heat: it can only light something as thin as itself. So you build a ladder of sizes, each lighting the next: tinder (hair-thin), kindling (matchstick to pencil), small fuel (finger to thumb), main fuel (wrist and up).</p>
<h3>Before you light: gather it all</h3>
<table><tr><th>Stage</th><th>Thickness</th><th>How much</th><th>Good sources in Australia</th></tr>
<tr><td>Tinder</td><td>Hair to grass stem</td><td>A double handful, fluffed loose</td><td>Dry grass, stringybark or paperbark rubbed to fluff, dead bracken, banksia cone fluff, old man's beard lichen, cotton wool, dryer lint, char cloth, shavings scraped from dry wood</td></tr>
<tr><td>Kindling</td><td>Matchstick to pencil</td><td>Two big double handfuls</td><td>Dead twigs snapped from standing shrubs and the lower branches of trees (they snap with a crack when dry), split sticks</td></tr>
<tr><td>Small fuel</td><td>Finger to thumb</td><td>An armful</td><td>Dead branches off the ground</td></tr>
<tr><td>Main fuel</td><td>Wrist and thicker</td><td>A night needs a stack as long and high as your body</td><td>Dead standing timber, fallen branches held off the ground. Hardwoods (gums, wattles, sheoak) burn long with good coals.</td></tr></table>
<h3>Ways to make a flame, most reliable first</h3>
<ol><li><b>Gas lighter</b> (Bic). Carry two in different places. Wet: blow it dry and it works again.</li>
<li><b>Matches</b> in a waterproof container with a striker.</li>
<li><b>Ferro rod</b> (Light My Fire, or any 8 to 10 mm rod): works wet, thousands of strikes. Hold the scraper still against the tinder and pull the rod back, so you do not knock the tinder apart. Needs fine fluffy tinder or cotton wool.</li>
<li><b>Steel wool across a 9 V battery</b> (never spark a car battery: it can explode and spray acid); a magnifying lens or the bottom of a clear water-filled bottle in strong sun onto dark tinder.</li>
<li><b>Flint and steel onto char cloth.</b></li>
<li><b>Friction (bow drill or hand drill):</b> a real skill needing dry soft wood and practice. Learn it before you need it, not when you are cold.</li></ol>
<h3>Lighting it</h3>
<ol><li>Clear the ground to bare soil for 3 metres round, with no logs or overhanging branches inside that. A platform of dry sticks keeps the tinder off wet ground.</li>
<li>A wrist-thick stick laid down as a brace. Tinder against it on the side away from the wind.</li>
<li>Lean a small handful of the thinnest kindling over the tinder against the brace, with gaps for air.</li>
<li>Light the tinder low on the windward side so the flame is blown into the pile.</li>
<li>As it catches, add kindling a few pieces at a time, thin before thick. If it sags, blow gently at the base.</li>
<li>Only when kindling is burning strongly, add small fuel, then main fuel. Fire climbs: build up, not out.</li></ol>
<h3>In rain and wet country</h3>
<ul><li>Dead wood still on the tree is drier than anything on the ground. Wrist-thick dead branches are dry in the middle: split them with a knife and a baton (a stick used as a hammer) and use the dry inside as kindling.</li>
<li>Shave feather sticks: thin curls left attached along a dry split stick. They light from a match.</li>
<li>Resin-soaked wood from old pine stumps, grass tree (Xanthorrhoea) resin and dry grass-tree skirts, and the oily bark of paperbarks and some eucalypts all burn when damp.</li>
<li>Carry fire starters: cotton wool rubbed with petroleum jelly, a stub of candle, strips of bike inner tube. A candle under damp kindling does the job a match cannot.</li>
<li>Build under a tarp pitched high, or under an overhang, never inside a closed shelter.</li></ul>
<h3>Fires for different jobs</h3>
<table><tr><th>Lay</th><th>How</th><th>For</th></tr>
<tr><td>Tipi</td><td>Sticks leaned into a cone over the tinder</td><td>Fast light and heat; wet wood</td></tr>
<tr><td>Log cabin</td><td>Layers laid crosswise in a square round a small tipi</td><td>Even cooking coals</td></tr>
<tr><td>Long fire</td><td>Two long logs side by side with fire between</td><td>Sleeping beside, pots resting on the logs</td></tr>
<tr><td>Star</td><td>Four or five logs like wheel spokes, pushed in as they burn</td><td>Least wood, least chopping</td></tr>
<tr><td>Dakota hole</td><td>A hole 30 cm deep with a second sloping tunnel for air</td><td>Wind, hiding the flame, little wood</td></tr></table>
<h3>Keeping it</h3>
<ul><li>Overnight: push two or three large hardwood logs together over the coal bed and cover lightly with ash. In the morning scrape back the ash and add tinder to the coals.</li>
<li>Carrying fire: a smouldering dry bracket fungus, cow pat or tightly rolled bark bundle in a tin with air holes can carry a coal for hours.</li>
<li>A reflector (stacked logs or a rock face behind the fire) and your shelter on the other side doubles the heat you feel.</li></ul>
<h3>Safety and the law</h3>
<ul><li class="danger">On Total Fire Ban days no fire in the open at all. In hot, dry, windy weather a campfire can kill you and others: in a real emergency use a hole, keep it tiny, and never leave it.</li>
<li>Never use river rocks or wet rocks round a fire: they can explode.</li>
<li>Put it out with water, stir, water again, until you can put your hand in the ash. Soil alone hides coals that burn for days.</li>
<li>Never burn treated pine (green or brown tinted), painted wood or plastics: the smoke is poison.</li></ul>`,
    scale: { 1: '<p>Alone: a small fire you can feed from where you sit. Gather the whole night\'s wood before dark.</p>', 10: '<p>About 10: one cooking fire and one warming fire, a fire keeper on the watch roster, a covered woodpile a week ahead.</p>', 70: '<p>Up to 70: a central kitchen with a proper stove or oven (see SK Machines, Power &amp; Build), wood cut a season ahead and stacked under cover, and written fire rules with buckets at every fire.</p>' },
    src: 'Australian state fire services (CFA, RFS) campfire safety rules; Australian Army Survival manual and US Army FM 21-76 Survival (public domain) for fire lays; our own words' },

  { id: 'shelter', icon: 'tent', t: 'Shelter: staying warm, dry and cool',
    k: 'shelter insulation ground bed tarp debris hut lean-to snow heat shade site selection hypothermia',
    q: 'You lose most heat to the ground and the wind, so get off the ground first (a bed of dry leaves or branches as thick as your forearm is long, pressed down), then block wind and rain. Small is warm. In heat, the rule reverses: shade, airflow, and stay off hot ground.',
    body: `
<h3>Where to put it</h3>
<ul><li>Not in a creek bed or gully (flash floods, cold air pools), not under dead branches or big gums (they drop limbs without warning), not on an ant nest or animal track.</li>
<li>A little up the slope from the valley floor is warmer at night. Use natural windbreaks: the lee side of a log, rock or thick scrub.</li>
<li>Near water and firewood, but 50 metres or more from the water's edge.</li>
<li>Door away from the wind. Where you can be seen from the air if you want rescue.</li></ul>
<h3>The bed comes first</h3>
<p>Cold ground takes heat far faster than cold air. Pile dry leaves, grass, bracken, bark or springy branches at least 30 cm thick before you lie on it; it will pack down to a third. A car seat, floor mats, a pack, coiled rope or cardboard all work. In a vehicle, the seats are already insulated: stay with the car.</p>
<h3>Shelters, quickest first</h3>
<table><tr><th>Shelter</th><th>Build</th><th>Time</th><th>Good for</th></tr>
<tr><td>What you carry</td><td>A tarp, poncho, space blanket or large garbage bag (cut a face hole near a corner and wear it)</td><td>Minutes</td><td>Rain and wind now</td></tr>
<tr><td>Tarp lean-to or A-frame</td><td>A ridge line between two trees at waist height, tarp over, edges pegged or weighted. Low and steep in bad weather.</td><td>15 minutes</td><td>Rain, with a fire in front</td></tr>
<tr><td>Fallen tree or rock overhang</td><td>Fill the gaps with branches and bark, bed inside</td><td>30 minutes</td><td>Wind</td></tr>
<tr><td>Debris hut</td><td>A ridge pole as long as you plus an arm, one end on a stump or forked stick at hip height, ribs leaned along both sides, then leaves and bark piled 60 cm thick over everything. Crawl in feet first and plug the door.</td><td>2 to 3 hours</td><td>Cold with no fire and no sleeping bag: your own body heat warms it</td></tr>
<tr><td>Bark or bough lean-to</td><td>A frame of poles thatched from the bottom up with bark sheets, leafy boughs or grass bundles, each row overlapping the one below</td><td>2 to 4 hours</td><td>Several nights, with a long fire in front</td></tr></table>
<h3>Cold and wet: what kills</h3>
<ul><li>Wet clothing in wind chills you many times faster than dry. Put the rain layer on before you are wet; take off a layer before you sweat.</li>
<li>Cover the head and neck. Loosen tight boots. Eat something and drink warm fluid before sleep.</li>
<li>Two or more people: share a shelter and body heat, weakest in the middle.</li>
<li>Shivering that stops, fumbling, slurred speech and wanting to lie down are hypothermia: shelter, dry clothes, insulation and warm sweet drinks now (see the Hypothermia card).</li></ul>
<h3>Snow</h3>
<p>Snow is good insulation. Dig into a deep drift or the hollow under a snow gum, make the sleeping bench higher than the entrance (cold air sinks out), poke a fist-sized air hole through the roof and keep it open, and insulate under you. Mark the outside with something bright.</p>
<h3>Heat and desert</h3>
<ul><li>Rest in shade through the heat of the day (10 am to 4 pm) and move or work at dawn, dusk and night.</li>
<li>Ground in full sun can be 20 °C hotter than the air a metre above it, and cooler again 30 cm below the surface: sit on something raised, or scrape a shallow trench in the shade.</li>
<li>Two layers of cover with an air gap (a tarp, then a second sheet 30 cm above it) are far cooler than one.</li>
<li>Stay with the vehicle: it is shade, a signal and a store. Sit under it or in its shadow, not inside it.</li>
<li>Keep clothes on, loose and light: bare skin loses water faster.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Building a big shelter: you cannot warm it. Just big enough to lie in.</li>
<li>Starting at dusk. Stop and build with two hours of light left.</li>
<li>No bed. A perfect roof over bare ground is still a cold night.</li></ul>`,
    scale: { 1: '<p>Alone: a debris hut or tarp and a thick bed. Stop early.</p>', 10: '<p>About 10: two or three group shelters facing a shared long fire, a rota to feed it.</p>', 70: '<p>Up to 70: use buildings, vehicles and tarps first. Plan about 3.5 m² of covered floor per person, toilets downhill and 30 m from water, and lanes between shelters as fire breaks.</p>' },
    src: 'Sphere Handbook 2018 (covered space); Wilderness Medical Society hypothermia guidelines; US Army FM 21-76 Survival (public domain); Bureau of Meteorology heat guidance; our own words' },

  { id: 'water', icon: 'drop', t: 'Finding and making water safe in the field',
    k: 'find water field bush desert signs birds dig soak collect dew rain transpiration bag solar still boil filter chlorine tablets ration',
    q: 'You need 3 to 4 litres a day at rest in mild weather, and up to a litre an hour working in heat. Look downhill, where green growth and animal tracks converge, and dig in the outside bends of dry creek beds. Treat all found water: boil it to a rolling boil, or filter then disinfect. Never drink sea water or urine.',
    body: `
<h3>How long you have</h3>
<p>About 3 days without water in mild weather; less than one in extreme heat with exertion. Thirst is a late sign. Dark, scant urine, headache and dizziness mean you are already short. Ration sweat, not water: rest in shade by day, breathe through the nose, do not talk more than needed, and drink what you have in regular sips.</p>
<h3>Where to look</h3>
<ul><li><b>Low ground.</b> Water runs downhill: follow gullies down to creeks. Rock holes and shaded pools last longest at the base of cliffs and in gorges.</li>
<li><b>Green lines</b> of trees and reeds across dry country mark water at or near the surface. River red gums, paperbarks, bulrushes and sedges mean water within digging distance.</li>
<li><b>Dry creek beds:</b> dig at the lowest point on the outside of a bend, or at the base of a rock bar, 30 to 100 cm down. Damp sand means keep going. Let the hole fill and clear.</li>
<li><b>Animals:</b> tracks converging downhill, grain-eating birds (finches, pigeons, galahs, zebra finches) flying low and straight at dawn and dusk are going to or from water. Bees are usually within a few kilometres of it; so are mosquitoes.</li>
<li><b>Coast:</b> dig behind the first dune, above the high tide line: fresh water floats on salt. Stop at the first wet sand.</li>
<li><b>Built things:</b> stock tanks, windmills, dams, roof tanks, toilet cisterns (the tank, not the bowl), hot water systems (drain valve at the bottom).</li></ul>
<h3>Collecting it</h3>
<table><tr><th>Method</th><th>How</th><th>Yield</th></tr>
<tr><td>Rain</td><td>A tarp or poncho tied by its corners with a low point into a container. Let the first minute rinse it.</td><td>1 mm of rain on 1 m² is 1 litre</td></tr>
<tr><td>Dew</td><td>At first light drag a clean cloth through grass, wring into a pot. Or tie cloths round your shins and walk.</td><td>Up to a litre an hour in heavy dew</td></tr>
<tr><td>Transpiration bag</td><td>A clear plastic bag tied airtight over a leafy branch of a non-poisonous tree in full sun (gums, wattles are fine), low corner weighted</td><td>100 to 300 mL a day per bag: use many</td></tr>
<tr><td>Solar still (pit)</td><td>A pit with a cup in the centre, green plants round it, clear plastic over the top, a stone making a low point over the cup</td><td>Usually under 500 mL a day. Often costs more sweat than it gives. Good for turning salt or foul water into fresh.</td></tr>
<tr><td>Tree roots</td><td>Some mallee and desert trees: lift a shallow root, cut into metre lengths and stand them in a container</td><td>Local knowledge needed</td></tr></table>
<h3>Making it safe</h3>
<ol><li><b>Clear it first.</b> Let it settle, then pour through a cloth, or through a bottle with the bottom cut off packed with cloth, sand and crushed charcoal. This removes dirt, not germs.</li>
<li><b>Boil:</b> bring to a rolling boil. That is enough at any height in Australia. Let it cool covered.</li>
<li><b>Or filter with a real filter</b> (Sawyer Squeeze or Mini, LifeStraw, Katadyn BeFree, MSR): removes bacteria and parasites but not viruses, so add chlorine if people or stock foul the source.</li>
<li><b>Or chlorine:</b> tablets (Aquatabs, Micropur) as the packet says; or plain unscented household bleach (4 to 5%: 2 drops per litre of clear water; 6%: 2 drops per 1.5 L; double if cloudy). Wait 30 minutes at 25 °C (1 hour at 15 °C, 2 hours at 5 °C). It should smell faintly of chlorine. Chlorine does not reliably kill Cryptosporidium: boiling or a filter does.</li>
<li><b>Or sunlight (SODIS):</b> clear water in a clear PET bottle of 2 litres or less, laid in full sun for 6 hours (2 days if cloudy).</li></ol>
<p class="danger">Boiling and filtering do not remove chemicals, fuel, heavy metals, blue-green algae toxins or salt. Avoid water with a scum of green paint-like algae, dead animals in it, an oily sheen, or below mines and farms where sprays are used. Sea water and urine dehydrate you faster.</p>
<h3>Carrying and rationing</h3>
<ul><li>Carry at least 4 to 5 litres per person per day in hot country, and keep an emergency reserve of at least 20 litres in the vehicle in the outback. In extreme heat carry 10 litres per person per day, plus 3 to 4 days extra.</li>
<li>If you must walk out: go at night, leave a note with your route, and do not leave a known water source without full containers and a clear target.</li></ul>
<p>Household and long-term water (tanks, bores, filters you can build, chlorinating a tank) is in SK Food, Water &amp; Health.</p>`,
    scale: { 1: '<p>Alone: 4 litres a day carried, a filter and tablets in your pocket, and a metal cup to boil in.</p>', 10: '<p>About 10 on the move: 40 to 50 litres a day. A 20 L pot, two filters, and two people whose only job at each stop is water.</p>', 70: '<p>Up to 70: you cannot carry it. Move from known water to known water, send scouts ahead, and set up a treatment point (settle, filter, chlorinate) at each camp.</p>' },
    src: 'WHO, Guidelines for drinking-water quality (4th ed.) and household water treatment guidance; Australian Government healthdirect and state health department emergency water treatment advice (bleach dosing); CDC, backcountry water treatment; our own words' },

  { id: 'navigate', icon: 'compass', t: 'Finding your way with no GPS',
    k: 'navigation map compass bearing pacing declination sun stars southern cross lost handrail catching feature dead reckoning',
    q: 'Stop as soon as you are unsure. Know your last certain position, use big features you cannot miss (a road, river or ridge) as handrails and backstops, walk on a bearing between them, and count paces for distance. With no compass, the sun is north at midday and the Southern Cross points to south.',
    body: `
<h3>Before you move</h3>
<ul><li>If people know where you are and you are not in danger, <b>stay put</b>: make yourself visible and wait. Most lost people who stay put are found within a day or two.</li>
<li>Move only if nobody knows where you are, you have no water, or the place is dangerous. Leave a note and an arrow.</li></ul>
<h3>Reading a topographic map</h3>
<ul><li>Scale 1:25,000: 4 cm on the map is 1 km. 1:50,000: 2 cm is 1 km. The blue grid squares are 1 km.</li>
<li>Contour lines join points of equal height. Close together is steep; far apart is flat. Vs pointing uphill are gullies; Vs or Us pointing downhill are spurs.</li>
<li>Grid reference: read the number along the bottom first, then up the side ("along the corridor, then up the stairs").</li>
<li>Turn the map until the features on it line up with the ground in front of you. Keep it turned that way as you walk.</li></ul>
<h3>Using a compass (Silva or Suunto baseplate type)</h3>
<ol><li><b>Take a bearing from the map:</b> lay the edge from where you are to where you want to go, arrow toward the target. Turn the dial until its lines are parallel to the map's north-south grid lines with N to the top. Read the number at the mark.</li>
<li><b>Allow for magnetic variation:</b> in eastern Australia magnetic north is about 10 to 13 degrees east of grid north, in Perth about 2 degrees west; the map margin gives the local figure. Map to ground: subtract an easterly variation. Ground to map: add it.</li>
<li><b>Walk it:</b> hold the compass flat, turn your whole body until the red needle sits in the outline arrow, sight along the direction arrow to a tree or rock on that line, walk to it, repeat.</li>
<li><b>Back bearing:</b> to return, add or subtract 180.</li></ol>
<h3>Distance by pacing and time</h3>
<ul><li>Count every second step (each time the left foot lands). Most adults take about 60 to 65 of these double paces per 100 m on flat ground, more uphill and in scrub. Measure your own over a known 100 m.</li>
<li>Time: about 4 to 5 km an hour on a track, 2 to 3 in open bush, 1 or less in thick scrub. Add an hour for every 300 to 500 m climbed.</li></ul>
<h3>Techniques that stop you getting lost</h3>
<ul><li><b>Handrail:</b> follow a long feature (creek, ridge, fence, powerline) that runs your way.</li>
<li><b>Backstop:</b> pick a feature beyond your target that you cannot miss (a road, a river). If you reach it, you have gone too far.</li>
<li><b>Aiming off:</b> heading for a point on a creek or track, aim deliberately to one side. When you hit the line you know which way to turn.</li>
<li><b>Look back</b> often: the country looks different on the way home.</li></ul>
<h3>With no compass</h3>
<ul><li><b>Sun:</b> rises roughly east, sets roughly west. In Australia south of the tropics it is due north at local midday.</li>
<li><b>Watch method (southern hemisphere):</b> point the 12 at the sun. North is halfway between the 12 and the hour hand. Take off an hour for daylight saving first.</li>
<li><b>Shadow stick:</b> stand a straight stick upright, mark the tip of its shadow, wait 15 to 20 minutes, mark again. The line from the first mark to the second runs west to east.</li>
<li><b>Southern Cross:</b> extend the long axis of the cross four and a half times its length from the foot. Drop straight down from that point to the horizon: that is south. The two Pointers confirm you have the right cross.</li>
<li>More detail: Sky, time and weather warnings.</li></ul>
<h3>If you are lost: STOP</h3>
<ol><li><b>S</b>top. Sit down. Drink.</li>
<li><b>T</b>hink. Where were you last certain? How long ago, in what direction?</li>
<li><b>O</b>bserve. High ground, sounds of roads or water, your own tracks.</li>
<li><b>P</b>lan. Go back to the last known point if you are sure of the way. If not, stay, signal and shelter. Following water downhill usually leads to tracks and people, but can lead into gorges: do not climb down anything you could not climb back up.</li></ol>`,
    scale: { 1: '<p>Alone: tell someone your route and return time, every time. That one habit saves more lives than any skill here.</p>', 10: '<p>About 10: a leader in front who navigates and a tail-ender who counts heads. Stop at every junction until the tail arrives.</p>', 70: '<p>Up to 70: move in groups of 8 to 12, each with a navigator, map and compass, leaving at intervals, with set meeting points and times.</p>' },
    src: 'Geoscience Australia, Map reading guide: how to use topographic maps; Geoscience Australia geomagnetic declination values; Australian Search and Rescue lost-person advice; our own words' },

  { id: 'farcare', icon: 'cross', t: 'First aid when help is hours or days away',
    k: 'remote first aid primary survey drsabcd bleeding tourniquet shock wound care infection evacuate decide monitor cpr how long',
    q: 'Work in order: Danger, Response, Send for help, Airway, Breathing, CPR, Defibrillator. Stop serious bleeding with hard direct pressure and a tourniquet for limbs if pressure fails. Then keep them warm, still and watched, write down what you see every 15 to 30 minutes, and decide early whether to carry them out, send for help or stay.',
    body: `
<h3>1. The first two minutes: DRSABCD</h3>
<ol><li><b>Danger:</b> to you first, then them. A second casualty helps nobody.</li>
<li><b>Response:</b> talk and squeeze the shoulders. No response: they are unconscious.</li>
<li><b>Send for help:</b> 000 or 112 from a mobile, a PLB or satellite messenger, a radio, or a runner with a written note of where, what and how many.</li>
<li><b>Airway:</b> open the mouth, clear anything you can see, tilt the head back and lift the chin (babies: head level).</li>
<li><b>Breathing:</b> look, listen and feel for 10 seconds. Breathing normally: roll them onto their side with the head tilted back (recovery position) and keep watching.</li>
<li><b>CPR</b> if not breathing normally: 30 compressions in the centre of the chest, one third of its depth, at 100 to 120 a minute, then 2 breaths. Keep going.</li>
<li><b>Defibrillator:</b> if there is one, switch it on and follow its voice.</li></ol>
<h3>2. Bleeding you can see</h3>
<ol><li>Press hard directly on the wound with a pad or your gloved hand. Do not lift it to look for 10 minutes. If blood soaks through, add more on top and press harder. If it soaks through again, take them off, find the exact spot that is bleeding and press there.</li>
<li>Lay them down. Keep the pressure on with a firm bandage.</li>
<li><b>Limb bleeding that pressure does not stop, or a limb torn off:</b> a tourniquet (CAT or SOFTT-W; or a wide band of cloth at least 5 cm, twisted tight with a stick). Place it 5 cm above the wound, never over a joint, leave it uncovered so staff can see it, and tighten until the bleeding stops. It hurts: that is right. Write the time on it or on their forehead. Do not loosen it once on; a medical team removes it.</li>
<li><b>Wounds where a tourniquet cannot go</b> (groin, armpit): apply firm direct pressure with both hands. If trained and a haemostatic dressing is available, apply it with firm direct pressure. For a neck wound, press on the bleeding side only, never both sides, and keep the airway clear.</li></ol>
<h3>3. Shock</h3>
<p>Pale, cold, clammy skin, fast weak pulse, fast breathing, thirst, anxiety, then confusion. It means not enough blood is reaching the organs, from bleeding (seen or inside), burns, severe dehydration or infection.</p>
<ul><li>Lay them flat. Stop any bleeding. Insulate under and over them: cold makes shock and bleeding worse.</li>
<li>Reassure. Give nothing to eat or drink.</li>
<li>Record pulse and breathing every 15 minutes. A pulse that keeps rising is bleeding that has not stopped.</li></ul>
<h3>4. Head to toe check</h3>
<p>Once the first threats are dealt with, check everything in order with your hands and eyes: head, neck, chest (both sides rising equally?), belly (hard or sore?), pelvis, each leg, each arm, then the back. Ask what hurts, what happened, what medicines and allergies they have, and when they last ate and drank. Write it down with the time.</p>
<h3>5. If you are there for hours or days</h3>
<table><tr><th>Need</th><th>Do</th></tr>
<tr><td>Warmth</td><td>Insulate from the ground first, dry clothes, wind and rain cover, warm sweet drinks if fully awake</td></tr>
<tr><td>Fluids</td><td>If awake and not vomiting: a cup every hour. Urine should be passed at least every 6 to 8 hours and be pale.</td></tr>
<tr><td>Wounds</td><td>After bleeding is controlled: wash out with at least a litre of drinkable water poured or squirted, cover with a clean dressing, change daily. Do not close a dirty or old wound: leave it open and covered.</td></tr>
<tr><td>Pain</td><td>Splint and support, cold packs, paracetamol or ibuprofen at the label dose if they can swallow</td></tr>
<tr><td>Toilet</td><td>Help them. Staying dry and clean prevents sores and chilling.</td></tr>
<tr><td>Watch</td><td>Record alertness, breathing rate and pulse every 30 minutes at first, then hourly. Worsening numbers are your warning.</td></tr>
<tr><td>Infection (after a day or more)</td><td>Spreading redness, heat, swelling, pus, fever: open the dressing, wash out again, soak in warm salty water, get them to care</td></tr></table>
<h3>6. Stay, go or send?</h3>
<ul><li><b>Call or send for help and stay</b> when: suspected spine injury, a broken thigh or pelvis, chest or belly injury, unconscious, a snakebite (bandage and splint the limb and keep them completely still), or anyone who cannot walk.</li>
<li><b>Walk out together</b> when: they can walk without making the injury worse, and no help is coming.</li>
<li><b>Sending runners:</b> two people if possible, carrying a written note: exact place (grid reference or coordinates), what happened and when, the casualty's condition, what you have done, how many are there, and what you need.</li>
<li>Leave the casualty with someone, shelter, water and a light. Mark the site so it can be seen from the air: bright cloth, a big V of logs or rocks, smoke by day and fire by night.</li></ul>
<h3>7. How long to continue CPR</h3>
<p>Continue until the person starts breathing normally, a defibrillator or medical help takes over, you are physically unable to go on, or it becomes dangerous. There is no set time to stop. Keep going until they recover, a health professional takes over, or you are too exhausted to continue.</p>
<p>Each injury has its own card in Emergency cards. Longer-term care (wounds, infection, broken bones, nursing, childbirth) is in SK Food, Water &amp; Health.</p>`,
    scale: { 1: '<p>Alone and injured: stop the bleeding first, then call, then make yourself warm and visible. Carry a PLB on your body, not in the pack.</p>', 10: '<p>About 10: two trained first aiders, one kit that everyone can find, and a practised plan for who goes for help.</p>', 70: '<p>Up to 70: a first aid post, a stretcher, four or more trained people, written casualty cards, and a radio schedule with the nearest help.</p>' },
    src: 'ANZCOR Guidelines 2 to 8 (basic life support), 9.1.1 (bleeding and tourniquets), 9.2.3 (shock), 9.4.8 (envenomation); Wilderness Medical Society practice guidelines for wound care and spine; St John Ambulance Australia; our own words' }
  ,
  { id: 'wildfood', icon: 'fish', t: 'Wild food as real calories: what pays and what does not',
    k: 'wild food calories fishing set lines fish trap yabbies rabbits trapping hunting foraging effort return rabbit starvation fat passive',
    q: 'Wild food rarely feeds a person fully, and never a large group for long. Go for what gives the most calories for the least effort: fish and yabbies on set lines and in traps that work while you sleep, rabbits and other pests near their warrens, eggs and shellfish, and large animals only when you can keep the meat. You need fat, not just lean meat.',
    body: `
<p class="warn">In normal times fishing, trapping and hunting in Australia are tightly controlled: licences, bag and size limits, closed seasons, protected species, and bans on snares, set lines and most nets in many waters. Those laws apply now. The methods marked "emergency only" are for a real survival situation where no help is coming. Native animals are protected; pest animals (rabbits, hares, feral pigs, goats, deer, foxes, carp) are not.</p>
<h3>The arithmetic</h3>
<table><tr><th>Food</th><th>kcal per kg of edible part</th><th>To cover one day (2,100 kcal)</th></tr>
<tr><td>Rabbit, kangaroo, venison (very lean)</td><td>1,000 to 1,400</td><td>About 1.7 kg of meat, and it still lacks fat</td></tr>
<tr><td>Feral pig, fatty cuts</td><td>2,000 to 3,000</td><td>About 0.9 kg</td></tr>
<tr><td>Lean fish (bream, flathead, redfin)</td><td>900 to 1,100</td><td>About 2 kg of fillet: 4 to 5 kg of whole fish</td></tr>
<tr><td>Oily fish (mullet, tailor, trout, eel, carp)</td><td>1,400 to 2,400</td><td>About 1 to 1.5 kg of flesh</td></tr>
<tr><td>Yabbies, crabs, prawns (meat only)</td><td>800 to 900</td><td>A bucketful each</td></tr>
<tr><td>Eggs</td><td>1,400 (about 70 kcal each)</td><td>30 eggs</td></tr>
<tr><td>Wild greens</td><td>150 to 300</td><td>Not possible: vitamins, not calories</td></tr>
<tr><td>Nuts and seeds (bunya, macadamia, wattle seed)</td><td>3,500 to 7,000</td><td>300 to 600 g: rich, but seasonal and local</td></tr></table>
<p><b>Rabbit starvation:</b> people living on very lean meat alone get diarrhoea, weakness and can die within weeks. The body needs fat or carbohydrate with protein. Eat the fat, marrow, brain, liver and tongue of every animal, and keep some stored grain, oil or roots to eat with meat.</p>
<h3>What pays best: passive methods</h3>
<p>A trap or set line works all night while you sleep or do other jobs. Ten set lines checked twice a day beat a day with one rod.</p>
<table><tr><th>Method</th><th>How</th><th>Notes</th></tr>
<tr><td>Yabby and crab traps</td><td>Opera-house or pyramid nets, or a tin with funnel ends, baited with meat, fish frames or a punctured can of pet food, in dams and slow water overnight</td><td>Dams hold kilos of yabbies. Opera-house traps drown platypus and turtles and are banned in several states: use open-top types.</td></tr>
<tr><td>Hand lines</td><td>Line, hook, sinker and bait on a handcaster or a bottle. Bait: worms, grubs, grasshoppers, bread, shrimp, fish gut</td><td>Dawn and dusk, snags and deep bends, a rising tide on the coast</td></tr>
<tr><td>Set lines (emergency only)</td><td>A line tied to a springy branch over the water, baited hook near the bottom, checked at dawn and dusk; or a long line across a pool with 10 short droppers</td><td>Illegal in most inland waters in normal times</td></tr>
<tr><td>Fish funnel trap (emergency only)</td><td>A cylinder of chicken wire or woven sticks 1 m long with a cone pointing inward at one end, baited, set facing downstream. Or a V of stakes or rocks across a shallow creek leading to a pen.</td><td>A bottle with its top cut off and pushed back in inverted catches minnows and shrimp for bait</td></tr>
<tr><td>Tidal trap</td><td>A low horseshoe wall of rocks on a tidal flat, open to shore. Fish swim over at high tide and are stranded as it falls.</td><td>Aboriginal stone fish traps of this kind are still standing after thousands of years</td></tr>
<tr><td>Shellfish and shore gathering</td><td>Pipis, cockles, oysters, mussels, periwinkles and limpets at low tide</td><td>Check your state fisheries or food authority for shellfish warnings first. Algal poisons can be there in clear water, and cooking does not remove them. If you cannot check, do not eat them. Never after heavy rain or near towns or drains. Cook all.</td></tr>
<tr><td>Cage traps for rabbits</td><td>A wire cage with a treadle door, set beside a warren, baited with carrot or apple, covered with a bag</td><td>Check at dawn. Legal for pest animals.</td></tr>
<tr><td>Carp</td><td>Corn, bread or worms on a small hook in still, muddy water</td><td>A pest everywhere in the Murray-Darling. Oily, bony, and good smoked or minced. Bleed and ice or cook quickly.</td></tr></table>
<h3>Active hunting</h3>
<ul><li>Worth it for large animals where they are plentiful: feral pigs, goats and deer. One goat is 15 kg of meat; one pig 30 kg or more with fat.</li>
<li>Only kill what you can carry, cool and preserve the same day. In warm weather meat is fly-blown in hours: have salt, a smoke rack or a drying line ready before the hunt (SK Food, Water &amp; Health: Salting, curing and smoking).</li>
<li>Firearms and bows need a licence and permission for the land. Stalking, shot placement, field dressing and butchering are in Hunting guides.</li></ul>
<h3>Plants</h3>
<ul><li>Eat only plants you can name with certainty. A few common, easy and widespread ones: dandelion, sow thistle, purslane (pigweed), warrigal greens (blanch first), blackberry, prickly pear fruit, bulrush (cumbungi) shoots and roots, wattle seed from known edible species.</li>
<li>Never eat wild mushrooms unless an expert in your area has shown you. Death caps kill and look harmless.</li>
<li>Full identification notes are in Edible plants A to Z in SK Food, Water &amp; Health.</li></ul>
<h3>Insects and small things</h3>
<p>Witchetty grubs (in the roots of wattles), bardi grubs, grasshoppers and crickets (legs and wings off, roasted), and termites are rich in fat and protein. Official health advice is not to eat wild insects. If you have no other food, cook everything right through. Avoid anything hairy, brightly coloured or strong-smelling.</p>
<h3>Common mistakes</h3>
<ul><li>Spending 3,000 kcal of walking to bring home 800 kcal of rabbit.</li>
<li>Counting on wild food instead of planting. It is a supplement and a stopgap.</li>
<li>Fishing out or trapping out one spot. Rotate places and take the plentiful pests first.</li></ul>`,
    scale: { 1: '<p>Alone: a hand line, ten hooks, a yabby net and a cage trap can add a meal a day near good water.</p>', 10: '<p>About 10: two people on fish, yabbies and trap lines can supply most of the group\'s protein in good country. Calories must still come from stores and crops.</p>', 70: '<p>Up to 70: wild food is a minor share. Organise it (a fishing crew, a hunting party twice a month, a smokehouse) and protect the stocks so they last.</p>' },
    src: 'USDA FoodData Central and Food Standards Australia New Zealand food composition tables (energy values); state fisheries rules (NSW DPI, VFA, Qld Fisheries) on traps and set lines; Speth, on protein poisoning ("rabbit starvation"); our own words' }
  ]
});
