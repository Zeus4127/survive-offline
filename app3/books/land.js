Book.add({ id: 'land', ski: 'car', title: 'Machines: Land', icon: '🚙', sub: 'Book 1', tile: 'Cars, 4WD, bikes, tractors, engines, welding', wide: true,
  intro: 'Keeping wheels turning when the nearest mechanic is a long way off. Cars, 4WDs, motorbikes, quads, tractors, heavy gear, small engines, fuel, welding and getting unstuck. Fix what you safely can, know when to stop, and always tell someone where you are going.',
  chapters: [
{ id: 'daily', icon: '🔍', t: 'The 5-minute check before a trip', k: 'oil coolant fluids belts hoses lights pre trip inspection',
body: `<p>Most breakdowns in the bush start as something you could have seen in the driveway. Do this cold, on flat ground, before any long drive.</p>
<ol>
<li><b>Oil.</b> Pull the dipstick, wipe, dip again. Between the marks, honey coloured to dark brown is fine. Milky means coolant is getting in (head gasket): do not go.</li>
<li><b>Coolant.</b> Look at the overflow bottle only. Never open a hot radiator cap: it sprays boiling coolant.</li>
<li><b>Belts and hoses.</b> Squeeze hoses: hard, cracked or soft and spongy means replace. Look for shiny, cracked or frayed belts.</li>
<li><b>Tyres.</b> Pressures cold (door sticker), tread at least 1.5 mm (the legal minimum in Australia), no cuts or bulges in the sidewalls. Check the spare too.</li>
<li><b>Brakes.</b> Fluid between MIN and MAX. A soft or long pedal means stop and get it looked at.</li>
<li><b>Lights and wipers.</b> Walk around with the lights on. Fill the washer bottle.</li>
<li><b>Under the car.</b> Fresh drips? Black = oil, green/orange/pink = coolant, red = transmission or power steering, clear and thin = probably air-con water (normal).</li>
<li><b>Battery.</b> Terminals tight and free of white crust.</li>
</ol>
<div class="tip">Take a photo of the engine bay when it is clean and healthy. When something looks wrong later, you have something to compare it to.</div>
<div data-list="precheck"></div>` },
{ id: 'breakdown', icon: '🛠️', t: 'Broken down: finding the fault', k: 'wont start overheating fault finding diagnose engine stall',
body: `<p>Get safe first: well off the road, hazard lights on, everyone out on the side away from traffic. Then work it out step by step.</p>
<h3>It won't start</h3>
<ul>
<li><b>Nothing at all, no lights:</b> flat battery or a loose or corroded terminal. Clean and tighten, then jump start.</li>
<li><b>Click, click, click:</b> battery too weak, or a bad starter connection. Jump start.</li>
<li><b>Cranks fine but won't fire:</b> fuel, spark or air. Out of fuel? Smell for fuel. Diesel that ran dry needs bleeding (see your handbook for the primer pump). Flooded petrol engine: hold the accelerator flat while cranking for 5 seconds.</li>
<li><b>Starts then dies:</b> blocked fuel filter, water in the fuel, or the immobiliser not reading the key. Try the spare key.</li>
</ul>
<h3>Overheating</h3>
<ul>
<li>Gauge climbing: turn the air-con off and the heater on full hot with the fan on high. It pulls heat out of the engine.</li>
<li>Stop, idle a minute, then turn off. Wait at least 30 minutes before touching the cap.</li>
<li>Look for: a burst hose, a broken fan belt, grass seeds blocking the radiator (common in the outback; brush them out from the engine side), a leaking water pump.</li>
<li>Top up slowly with the engine running and cool. Plain water will get you out; flush and refill with coolant later.</li>
<li>A split hose can be wrapped tight with self-amalgamating tape. Run with the cap loosened one click to keep pressure low, and drive gently.</li>
</ul>
<h3>Warning lights</h3>
<ul>
<li><b>Red oil can:</b> stop now. Running with no oil pressure wrecks an engine in minutes.</li>
<li><b>Red battery:</b> the alternator is not charging, usually a broken belt. You have what is left in the battery: turn off everything you can and get somewhere.</li>
<li><b>Orange engine light:</b> keep going gently and get it scanned. Flashing means misfire: slow down.</li>
</ul>
<div class="tip">A cheap OBD2 Bluetooth reader and a free phone app will read engine fault codes on most cars made after about 2006. Keep one in the glovebox.</div>` },
{ id: 'battery', icon: '🔋', t: 'Jump starting and flat batteries', k: 'jump start leads booster pack flat battery',
body: `<ol>
<li>Both vehicles off. Leads untangled. No smoking, batteries give off hydrogen.</li>
<li><b>Red</b> to the flat battery's <b>+</b>. Other red end to the good battery's <b>+</b>.</li>
<li><b>Black</b> to the good battery's <b>−</b>. Last black end to bare metal on the flat car's engine, away from the battery (not the battery itself: the last connection sparks).</li>
<li>Start the good car, run it 2 to 3 minutes, then try the flat one. Don't crank for more than 10 seconds at a time.</li>
<li>Remove in reverse order. Drive at least 30 minutes to recharge.</li>
</ol>
<img class="fig" src="img/fig_jump.svg" alt="Jump start lead order">
<div class="warn">Some modern cars say "jump only from the under-bonnet posts" and some hybrids and EVs must never jump another car. Read the handbook. Never jump a frozen, cracked or swollen battery.</div>
<p>A lithium jump pack (booster) fits in the glovebox and needs no second car. Recharge it every 3 months. A battery that keeps going flat after 3 to 5 years is simply worn out.</p>
<p>For dual batteries, DC-DC chargers and 12 V systems see <a href="books.html#power/twelve">Power: 12 V systems</a>.</p>` },
{ id: 'tyres', icon: '🛞', t: 'Tyres: changing, plugging and pressures', k: 'flat tyre puncture plug kit pressures sand psi jack wheel change',
body: `<h3>Changing a wheel safely</h3>
<ol>
<li>Firm, flat ground. Handbrake on, in gear or Park, chock the wheel diagonally opposite.</li>
<li>Crack the nuts a half-turn loose <b>before</b> jacking.</li>
<li>Jack only at the jacking points in the handbook. On sand or soft ground put a flat board under the jack.</li>
<li>Never put any part of your body under a car held up only by a jack. Slide the spare under the sill as a backstop.</li>
<li>Spare on, nuts snug in a star pattern, lower, then tighten firmly in a star pattern. Re-check after 50 km.</li>
</ol>
<img class="fig" src="img/fig_wheelnuts.svg" alt="Wheel nut order">
<h3>Plugging a tubeless tyre</h3>
<p>A tread puncture (not sidewall) can be plugged on the spot with a kit: pull the object, ream the hole, push in a sticky plug, cut it off, pump up. It is a get-home fix: have the tyre checked properly. Sidewall cuts cannot be safely plugged.</p>
<h3>Pressures off-road</h3>
<table><tr><th>Ground</th><th>Rough guide (light 4WD, normal road ~36 psi)</th></tr>
<tr><td>Gravel, corrugations</td><td>28 to 30 psi, slower speeds</td></tr>
<tr><td>Sand</td><td>18 to 20 psi</td></tr>
<tr><td>Very soft sand, bogged</td><td>15 psi, under 20 km/h</td></tr>
<tr><td>Mud, rock</td><td>20 to 25 psi</td></tr></table>
<p>Lower pressure means a longer footprint and more grip, but more heat and sidewall risk. Pump back up before bitumen and highway speeds. Carry a gauge, a 12 V compressor and a deflator.</p>
<div class="law">In Australia tyres must have at least 1.5 mm of tread across the tyre. Fitting different-sized tyres or rims can affect roadworthiness and insurance: check your state's vehicle standards.</div>` },
{ id: '4wd', icon: '⛰️', t: '4WD driving: sand, mud, hills and water', k: 'four wheel drive low range diff lock sand dune hill descent water crossing creek',
body: `<h3>The basics</h3>
<ul>
<li><b>High range 4WD (4H):</b> gravel, wet tracks, easy sand. <b>Low range (4L):</b> steep, rocky, slow and soft going.</li>
<li>Part-time 4WDs must not stay in 4WD on dry bitumen: the driveline winds up and breaks.</li>
<li>Keep thumbs outside the steering wheel rim on rough tracks: a wheel that kicks back can break them.</li>
<li>Walk any section you cannot see over or into. Drive slowly and smoothly.</li>
</ul>
<h3>Sand</h3><ul><li>Drop pressures first. Keep momentum, steer gently, don't stop on an up-slope. When it stops climbing, back down the way you came and try again.</li><li>Drive beaches at low tide, check local permits and rules (many beaches need a permit, some are closed to vehicles).</li></ul>
<h3>Mud</h3><ul><li>Steady momentum in a low gear. If the wheels spin and you stop moving, stop: spinning just digs you in. Rock the steering side to side for bite.</li></ul>
<h3>Hills</h3><ul><li>Go straight up and straight down, never across a steep slope. Going down: low range first or second, let engine braking do the work, feet off the brake unless needed.</li>
<li>Stalled going up: brake, restart in reverse low, and let it back you straight down under engine braking. Never turn around on a steep slope.</li></ul>
<h3>Water crossings</h3>
<ul>
<li>Never cross flood water. Most flood deaths in Australia are people driving into water. If it's flooded, forget it.</li>
<li>Check depth, current and bottom. In croc country (north of about Rockhampton to Broome) <b>never walk a crossing</b>: use a stick from the bank, watch other vehicles, or wait.</li>
<li>Rough limit: no deeper than the middle of the wheel without a snorkel and preparation. Know where your air intake is.</li>
<li>Steady walking pace, making a small bow wave. Don't stop and don't change gear mid-stream.</li>
<li>After: dry the brakes by riding them gently. Check diff and gearbox oil later: milky means water got in.</li>
</ul>
<img class="fig" src="img/fig_watercross.svg" alt="Water crossing depth guide">
<div data-flow="cross"></div>
<div class="warn">If you're stuck, stay with the vehicle. It is easier to find than a person walking. See <a href="xapp:1/survive.html#/home">Survive &amp; Hunt</a> for stranded-in-the-outback survival.</div>` },
{ id: 'recovery', icon: '🪢', t: 'Bogged: getting unstuck safely', k: 'recovery snatch strap winch maxtrax recovery boards shackle bogged stuck tow point',
body: `<div class="danger"><b>Recovery gear kills people every year in Australia.</b> A strap or winch cable that lets go, or a tow ball that snaps off, becomes a missile. Use only <b>rated recovery points</b> bolted to the chassis. <b>Never use a tow ball</b> for a snatch.</div>
<h3>Self recovery first (cheap and safe)</h3>
<ol><li>Stop spinning the wheels the moment you stop moving.</li>
<li>Let tyre pressures down (sand: 15 psi).</li>
<li>Dig out in front of all four wheels and clear under the chassis if it's sitting on the ground.</li>
<li>Recovery boards (traction boards) wedged hard under the front of the tyres. Low range, gentle throttle.</li>
<li>No boards? Branches, floor mats, spinifex, rocks.</li></ol>
<h3>Snatch strap</h3>
<ul><li>Strap rated 2 to 3 times the stuck vehicle's weight (GVM). Attach with rated soft shackles or bow shackles to rated points, never knot it.</li>
<li>Put a recovery damper or a heavy bag over the middle of the strap.</li>
<li>Agree signals by UHF first. Everyone else stands back at least 1.5 times the strap length, well off to the side.</li>
<li>Small slack (about 1 to 2 m), the recovering car pulls away firmly in low range. Build up gently: a hard snatch breaks things.</li></ul>
<h3>Winching</h3>
<ul><li>Use a tree trunk protector strap low on a solid tree, or a buried spare as an anchor. Never wrap the cable around itself.</li>
<li>Leave at least 5 wraps on the drum. Wear gloves. Damper on the line. Never step over the line.</li>
<li>Engine running while winching to keep the battery up. Winch in short bursts.</li>
<li>A snatch block doubles the pull and lets you pull around corners.</li></ul>
<img class="fig" src="img/fig_recovery.svg" alt="Snatch strap recovery set-up">
<img class="fig" src="img/fig_snatchblock.svg" alt="Winching with a snatch block">
<div data-list="recoverykit"></div>` },
{ id: 'moto', icon: '🏍️', t: 'Motorbikes and dirt bikes', k: 'motorcycle trail bike enduro chain tyre clutch lams rider',
body: `<ul>
<li><b>Gear:</b> approved helmet (law on roads), boots, gloves, armour. On dirt, knee and chest protection and goggles. Most serious injuries are legs and head.</li>
<li><b>Chain:</b> check slack (usually 25 to 35 mm of up-and-down play, see the swingarm sticker), clean and lube every few hundred dirt kilometres. A chain that's lost its lube goes fast in dust.</li>
<li><b>Air filter:</b> on dirt bikes, clean and re-oil the foam filter often. A dirty or dry filter lets dust destroy the engine.</li>
<li><b>Punctures:</b> tubed tyres: carry a spare tube, two tyre levers, patches and a pump. Learn to change a tube at home first.</li>
<li><b>Bush riding:</b> stand on the pegs on rough ground, grip with your knees, look where you want to go, cover the clutch.</li>
<li>Ride with a mate or carry a PLB. A rider down in scrub is very hard to find.</li>
</ul>
<div class="law">Australian learner and novice riders must ride approved LAMS bikes (Learner Approved Motorcycle Scheme). Riding an unregistered dirt bike on a public road or in a state forest without registration (or the state's recreational rego) is illegal. Check your state's licensing site.</div>` },
{ id: 'quads', icon: '🚜', t: 'Quads and side-by-sides', k: 'quad bike atv side by side rollover operator protection device opd farm',
body: `<div class="danger">Quad bikes are one of the biggest killers on Australian farms. Most deaths are rollovers, often at low speed on a slope, often with a load or sprayer on the back.</div>
<ul>
<li>Since October 2021 new quads sold in Australia must meet the safety standard, including an operator protection device (OPD, a roll bar that stops the bike pinning you) or meeting stability rules. Fit one to older bikes.</li>
<li>Wear a helmet every time, even for 50 metres.</li>
<li>No passengers on a single-seat quad. No children under 16 on adult-size quads.</li>
<li>Loads lift the centre of gravity: keep within the rated rack weight and slow right down. Liquid tanks slosh.</li>
<li>On a slope, lean your body uphill. Never ride across a steep side slope. If it starts to tip, get off on the uphill side.</li>
<li>Many farms are switching to side-by-sides (with seatbelts and ROPS) for jobs with loads and slopes. Wear the seatbelt.</li>
</ul>
<div class="law">Work health and safety laws (SafeWork in each state) apply to quads used for work. Some states have rebate schemes for OPDs or swapping to a side-by-side.</div>` },
{ id: 'tractors', icon: '🌾', t: 'Tractors and farm machinery', k: 'tractor pto rops rollover hydraulics implements baler slasher',
body: `<ul>
<li><b>Rollover protection (ROPS) and a seatbelt.</b> Tractors in Australia must have ROPS. Wear the belt: the ROPS only saves you if you stay inside it.</li>
<li><b>Power take-off (PTO):</b> a spinning PTO shaft grabs loose clothing and hair in a fraction of a second. Keep the guards on. Disengage the PTO, stop the engine and pull the key before you get off to clear a blockage.</li>
<li><b>Hydraulics:</b> lower implements to the ground before you leave the seat. A pin-hole hydraulic leak can inject oil under the skin: find leaks with cardboard, never your hand. Injection injury is a hospital emergency.</li>
<li><b>Slopes and banks:</b> drive straight up and down. Front-end loader: keep the bucket low when moving.</li>
<li><b>Hitching:</b> hitch only to the drawbar, never above the axle (the tractor can flip backward).</li>
<li><b>Daily:</b> engine oil, coolant, hydraulic fluid, air filter (blow it out in dusty work), grease nipples (every 10 hours on most implements), tyre pressures.</li>
</ul>
<div class="law">Tractors on public roads need registration or conditional registration and must follow your state's agricultural vehicle rules (lights, flags, width limits).</div>` },
{ id: 'heavy', icon: '🏗️', t: 'Heavy and odd machines', k: 'excavator bobcat skid steer forklift loader dozer crane ewp high risk work licence chainsaw log splitter',
body: `<p>Excavators, skid steers (often called a Bobcat), loaders, dozers, forklifts, cranes and elevated work platforms can do a week's work in an hour, and kill in a second.</p>
<ul>
<li><b>Walk around first:</b> leaks, cracked welds, worn pins and bushes, tracks or tyres, guards on.</li>
<li><b>Three points of contact</b> getting on and off. Most injuries on heavy gear are falls getting off.</li>
<li><b>Before you dig:</b> call or log on to <b>Before You Dig Australia (1100)</b>. Hitting a gas main or power cable is deadly.</li>
<li><b>Overhead power lines:</b> keep the boom well clear. Distances depend on the voltage: ask the network company. If you hit a line, stay in the cab unless it is on fire; if you must leave, jump clear with feet together and shuffle away.</li>
<li><b>Exclusion zone:</b> nobody within the swing radius of an excavator. Operators can't see behind them.</li>
<li><b>Never lift people</b> in a bucket or on forks.</li>
<li><b>Chainsaws and log splitters:</b> chaps, helmet with visor and ear muffs, steel caps. Never cut above shoulder height. Know where the tree will fall and have two escape paths at 45° behind you.</li>
</ul>
<div class="law">In Australia a <b>high risk work licence</b> (from your state's SafeWork regulator) is needed for forklifts, most cranes, boom-type elevating work platforms with a boom of 11 m or more, dogging, rigging and scaffolding. Excavators, loaders and skid steers have no national licence, but for work you must be able to show you are competent (training or a verification of competency).</div>` },
{ id: 'small', icon: '⚙️', t: 'Small engines: mowers, pumps, generators, chainsaws', k: 'two stroke four stroke carburettor carby spark plug pull start fuel pump outboard',
body: `<h3>2-stroke or 4-stroke?</h3>
<ul><li><b>2-stroke</b> (chainsaws, whipper snippers, older outboards, dirt bikes): oil is mixed into the fuel. No oil filler on the engine. Wrong mix or no oil seizes it.</li>
<li><b>4-stroke</b> (most mowers, generators, pumps): plain fuel, separate oil in the sump. Check oil every use.</li></ul>
<div data-calc="fuelmix"></div>
<h3>Won't start? Fuel, spark, air</h3>
<ol>
<li><b>Fuel:</b> fresh fuel (petrol goes stale in a few months and gums up carbies). Fuel tap on, choke on for a cold start.</li>
<li><b>Spark:</b> pull the plug. Black and sooty = too rich or choke stuck; wet = flooded (dry it, pull through a few times with the plug out); oily = worn or wrong mix. Clean, gap it (usually 0.6 to 0.8 mm, check the manual) or replace. Test: plug in its lead, earth it on the engine, pull: you should see a blue spark.</li>
<li><b>Air:</b> clean or replace the air filter.</li>
<li>Still nothing: the carburettor's tiny jets are probably gummed from stale fuel. Remove the bowl, spray carby cleaner through the jets, blow out (no wire, it scratches them).</li>
</ol>
<h3>Storing for more than a month</h3>
<p>Either run it dry or add fuel stabiliser and run it for 2 minutes to get treated fuel into the carby. Change 4-stroke oil before storage.</p>
<div class="warn">Never run a generator, pump or any engine inside a house, shed, tent or caravan. Carbon monoxide has no smell and kills. See <a href="books.html#power/genset">Generators</a>.</div>` },
{ id: 'diesel', icon: '🛢️', t: 'Modern diesels: water, DPF and AdBlue', k: 'diesel engine dpf diesel particulate filter adblue def regeneration water in fuel injectors common rail glow plugs',
body: `<ul>
<li><b>Water in fuel</b> is the big killer of modern common-rail diesels: the injection system runs at very high pressure with tiny clearances. Drain the water trap (the filter usually has a drain tap and a warning light), carry spare filters, and add a pre-filter with a water separator for remote trips.</li>
<li><b>Fill up at busy servos</b> where fuel turns over. In remote areas, filter drum fuel through a water-separating funnel.</li>
<li><b>DPF (diesel particulate filter):</b> traps soot and burns it off ("regeneration") on longer drives. Lots of short trips or slow low-range work can block it: you get a warning light and low power. A 20 to 30 minute highway run at steady speed usually clears it. Don't turn the engine off mid-regeneration if you can help it.</li>
<li><b>AdBlue (DEF):</b> many newer diesels need it. Run out and the vehicle will limit power or refuse to restart. Carry a spare 10 L on long trips; it goes off in heat and over about 12 months, and must never go in the fuel tank.</li>
<li><b>Glow plugs:</b> on cold mornings wait for the coil light to go out before cranking.</li>
<li><b>Oil:</b> use the oil spec the maker says (low-ash oils for DPF engines). Change it on time: soot thickens diesel oil.</li>
<li><b>Snorkels</b> help keep dust and water out of the intake on rough tracks. Clean the air filter more often in dust.</li>
</ul>` },
{ id: 'truck', icon: '🚛', t: 'Trucks: driving and load restraint basics', k: 'truck heavy vehicle load restraint fatigue work diary air brakes gear splitter',
body: `<ul>
<li><b>Licence:</b> anything over 4.5 t GVM needs a heavy vehicle licence (see <a href="#land/licences">Licences</a>).</li>
<li><b>Stopping distances</b> are far longer than a car's, and worse loaded or downhill. Leave big gaps and select a low gear <b>before</b> a long descent, not halfway down.</li>
<li><b>Air brakes:</b> wait for full pressure before moving; a warning buzzer means low air: stop safely. Drain air tanks daily to clear water (in the cold it can freeze in the lines).</li>
<li><b>Load restraint:</b> loads must be restrained to the national Load Restraint Guide: chains or straps rated for the weight, headboards and gates, load spread over the axles. An unrestrained load can kill the driver when braking.</li>
<li><b>Fatigue:</b> heavy vehicles over 12 t GVM fall under national fatigue law in most states: work and rest limits and a work diary. Fatigue is a leading cause of truck crashes.</li>
<li><b>Daily walk-around:</b> tyres (including inner duals), wheel nuts (rust streaks mean loose), lights, air leaks (listen), coupling, load.</li>
<li><b>Mirrors and blind spots:</b> the space right in front, beside the passenger door and behind is invisible. Use a spotter to reverse.</li>
</ul>
<div class="law">National Heavy Vehicle Regulator (nhvr.gov.au) for mass, dimension, fatigue and load restraint rules (WA and NT have their own for some of these).</div>` },
{ id: 'chainsaw', icon: '🪚', t: 'Chainsaw care and sharpening', k: 'chainsaw chain sharpen file depth gauge raker tension bar oil kickback chaps',
body: `<div class="danger">Kickback (the bar tip touching wood and flicking the saw back at you) causes many of the worst chainsaw injuries. Never cut with the top quarter of the bar tip. Keep the chain brake working. Wear chaps, helmet with visor and ear muffs, gloves and steel-cap boots.</div>
<h3>Sharp chain</h3>
<ul><li>A sharp chain pulls itself in and throws <b>chips</b>. A blunt one makes <b>dust</b>, needs pushing, and cuts crooked. Sharpen every tank or two of fuel, and after touching dirt or a rock.</li>
<li>Use the round file size for your chain (stamped on the drive links or in the manual; commonly 4.0, 4.8 or 5.5 mm) in a file guide.</li>
<li>File from the inside of each cutter outward, at the angle marked on the guide (usually about 30°), level, 3 to 5 even strokes. Do every cutter on one side, then turn the saw and do the other side.</li>
<li>Every few sharpenings, check the <b>depth gauges</b> (rakers) with a depth gauge tool and file down any that stand proud with a flat file.</li></ul>
<h3>Daily care</h3>
<ul><li><b>Tension:</b> engine off, gloves on. The chain should fit snugly on the bottom of the bar but still pull round by hand. Re-check after the first few cuts (chains stretch when warm).</li>
<li><b>Bar oil:</b> fill every time you fuel. Point the bar at a light surface and rev: you should see an oil line.</li>
<li>Clean the air filter, the bar groove and oil hole. Turn the bar over now and then for even wear.</li>
<li>Fuel: correct 2-stroke mix (<a href="#land/small">Small engines</a>).</li></ul>` },
{ id: 'fuel', icon: '⛽', t: 'Fuel: storing, keeping and moving', k: 'petrol diesel jerry can storage stabiliser diesel bug water contamination shelf life',
body: `<table><tr><th>Fuel</th><th>Keeps (roughly, sealed, cool, dark)</th></tr>
<tr><td>Petrol (ULP)</td><td>3 to 6 months; up to about 12 with stabiliser</td></tr>
<tr><td>E10</td><td>Shorter: the ethanol pulls in water. Avoid it for stored fuel and small engines.</td></tr>
<tr><td>Diesel</td><td>6 to 12 months, longer if kept dry and treated</td></tr>
<tr><td>Premix 2-stroke</td><td>About 1 month: mix small batches</td></tr>
<tr><td>LPG</td><td>Doesn't go off; cylinders must be in test date</td></tr></table>
<ul>
<li>Use approved fuel containers only (Australian Standard marked). Red for petrol, yellow for diesel is the common habit: label them anyway.</li>
<li>Store outside living areas, away from ignition, ventilated, in the shade. Don't fill containers in a vehicle or ute tray: put them on the ground (static).</li>
<li>Rotate stock: use the oldest first and refill.</li>
<li><b>Diesel bug:</b> microbes grow where water meets diesel, making black slime that blocks filters. Keep tanks full (less condensation), drain water traps, use a biocide for long storage.</li>
<li>Carry a spare fuel filter and water separator bowl for diesel trips.</li>
<li>Siphon only with a pump. Never mouth-siphon: fuel in the lungs is a medical emergency.</li>
</ul>
<div class="law">Each state limits how much fuel you can store at home without a licence or notification (often small amounts like 25 to 50 litres of petrol for a house). Check your state's dangerous goods regulator before stockpiling.</div>
<div data-calc="range"></div>` },
{ id: 'weld', icon: '🔥', t: 'Welding and metal repairs', k: 'stick welder mig tig arc electrode oxy gas brazing grinder fabrication bush repair',
body: `<h3>Which welder?</h3>
<ul><li><b>Stick (MMA, arc):</b> cheap, works outdoors in wind, works on dirty steel. The best all-rounder for farm and bush repair. 2.6 mm general purpose rods (E6013) are easy for beginners.</li>
<li><b>MIG:</b> fast and easy on clean steel, but wind blows the gas away outdoors (gasless flux-core wire helps).</li>
<li><b>TIG:</b> neat, slow, for thin metal, stainless and aluminium. Learn the others first.</li></ul>
<h3>Safety</h3>
<ul><li>Auto-darkening helmet, shade 10 to 13 for arc. Arc flash burns eyes like sunburn ("welder's flash") within seconds, including bystanders'.</li>
<li>Leather gloves, cotton or wool clothes (synthetics melt into skin), boots, no cuffs to catch sparks.</li>
<li>Clear 10 m of anything flammable, have water or an extinguisher, and watch for smouldering for 30 minutes after.</li>
<li><b>Galvanised steel:</b> grind the zinc off first and work with good airflow. Zinc fumes cause "metal fume fever".</li>
<li><b>Never weld or cut a fuel tank, drum or container</b> that has held fuel or chemicals, even "empty". Vapour explodes.</li>
<li>Welding on a vehicle: disconnect the battery and put the earth clamp close to the weld so current doesn't run through bearings and electronics.</li></ul>
<h3>Getting a sound weld (stick)</h3>
<ol><li>Grind to bright metal. Bevel thick pieces into a V.</li><li>Earth clamp on clean metal near the job.</li><li>Strike like a match, then hold a short arc (about the rod's thickness). It should sound like bacon frying.</li><li>Drag the rod at about 15° to 20°, moving steadily. Chip slag between passes.</li></ol>
<p><b>Without a welder:</b> Bolts and plate, hose clamps, fencing wire and a twitch stick, two-part epoxy putty (for tanks and castings, as a temporary fix), and careful improvisation. See <a href="books.html#build/steel">Build: steel and metalwork</a> and <a href="books.html#build/smith">Blacksmithing</a>.</p>` },
{ id: 'lockout', icon: '🔑', t: 'Locked out of your own vehicle', k: 'locked out keys lost spare key locksmith roadside assistance key fob',
body: `<p>This page is only about your own vehicle and legal ways back in. It does not cover getting into vehicles.</p>
<h3>Prevent it</h3>
<ul><li>Keep a spare key somewhere you can reach without the car: in your wallet (a cheap blade-only key opens the doors on many older cars), with a travel mate, or a locked key safe at home.</li>
<li>On remote trips, the driver and a passenger each carry a key.</li>
<li>Keyless fobs usually have a hidden metal key blade inside, and a hidden keyhole under a cap on the driver's door handle. Find both now, at home.</li>
<li>Replace the fob battery every couple of years and carry a spare coin cell (often CR2032).</li>
<li>Never leave keys in the ignition or on the seat "for a second".</li></ul>
<h3>Locked out: legal ways in</h3>
<ol><li><b>Child, person or animal locked in a hot car: call 000 now.</b> Emergency services will get in. Car interiors heat up deadly fast.</li>
<li>Call your roadside assistance (NRMA, RACV, RACQ, RAA, RAC, RACT, AANT) or the one with your insurance. Lockouts are usually covered.</li>
<li>Call a licensed locksmith. Expect to show ID and proof that the vehicle is yours. That check is a good thing.</li>
<li>Many newer cars can be unlocked by the maker's phone app or connected service.</li>
<li>Your dealer can cut a new key or code a fob from the VIN with proof of ownership.</li></ol>
<p>Out remote with no signal and no spare: stay with the vehicle, shelter in shade, and use your PLB or satellite messenger if you are in real danger. See <a href="xapp:1/survive.html#/home">Survive &amp; Hunt</a>.</p>` },
{ id: 'towing', icon: '🚐', t: 'Towing trailers and caravans', k: 'tow towing caravan trailer ball weight download sway brakes electric brake controller safety chains gvm gcm atm weight distribution hitch reversing',
body: `<h3>Know your weights</h3>
<ul><li><b>ATM</b>: the most the loaded trailer may weigh. <b>Tow capacity</b>: the most the car may tow. <b>Ball weight</b> (download): how much the trailer pushes down on the tow ball, usually aim for about 10% of the trailer's weight.</li>
<li><b>GVM</b>: the most the loaded car may weigh, and ball weight counts toward it. <b>GCM</b>: car plus trailer together. Many utes can't carry a full tray, full crew and their full tow rating at once.</li>
<li>Weigh the rig at a public weighbridge, loaded for a trip. It is inexpensive, and many rigs turn out to be over their limits.</li></ul>
<h3>Trailer brakes (Australian rules)</h3>
<table><tr><th>Trailer loaded weight (ATM)</th><th>Brakes</th></tr>
<tr><td>Up to 750 kg</td><td>None required</td></tr>
<tr><td>750 kg to 2,000 kg</td><td>Brakes on at least one axle (override brakes allowed)</td></tr>
<tr><td>2,000 kg to 4,500 kg</td><td>Brakes on all wheels worked from the driver's seat (electric brake controller) plus a breakaway system that stops the trailer if it comes off</td></tr></table>
<h3>Hitching</h3>
<ol><li>Coupling locked and pinned. Check it has actually dropped onto the ball.</li><li>Safety chains crossed under the drawbar with rated shackles, short enough that the drawbar can't hit the ground.</li><li>Breakaway cable connected, lights plugged in and tested, jockey wheel up and locked, handbrake off.</li><li>Extended towing mirrors if the van is wider than the car.</li></ol>
<h3>Sway</h3>
<ul><li>Causes: too little ball weight (heavy items at the back), too fast, crosswinds, trucks passing.</li><li>If it starts: <b>don't brake hard and don't steer against it</b>. Ease off the accelerator, hold the wheel straight, and gently apply the trailer brakes alone with the controller's manual lever. That pulls the rig straight.</li><li>Load heavy items low and over the axles. Keep water tanks full or empty, not sloshing half full.</li></ul>
<h3>Reversing</h3><p>Hold the bottom of the steering wheel: move your hand the way you want the trailer's back to go. Small inputs, go slow, use a spotter with agreed hand signals.</p>
<img class="fig" src="img/fig_hitch.svg" alt="Hitching: coupling on the ball, crossed safety chains, breakaway cable and plug">` },
{ id: 'ev', icon: '🔌', t: 'Electric and hybrid vehicles', k: 'ev electric vehicle hybrid phev charging high voltage orange cable range v2l vehicle to load battery fire tow flat 12v',
body: `<div class="danger"><b>High voltage.</b> EVs and hybrids run at several hundred volts. The <b>orange</b> cables and anything marked with a high-voltage label are not for DIY, ever. Only trained technicians work on them.</div>
<h3>Living with one off the beaten track</h3>
<ul><li><b>Range drops</b> with speed, heat or cold, headwinds, hills, roof racks and especially towing (often by 40 to 50%). Plan charging stops with a margin.</li>
<li><b>Charging:</b> a normal 10 A power point adds roughly 10 to 15 km of range an hour; a 15 A outlet (caravan park) more; a 7 kW wall charger about 40 km an hour; DC fast chargers 200+ km in 20 to 30 minutes. Carry the portable charger and a 15 A adapter where allowed.</li>
<li>Use only heavy-duty, short, fully unrolled extension leads if you must use one; better not to. Never daisy-chain.</li>
<li><b>Generators:</b> some EVs will slow-charge from a good inverter generator, many won't accept the power. Test at home before you rely on it.</li>
<li><b>The small 12 V battery</b> still runs the computers. If it goes flat the car is "dead" even with a full main battery. Many EVs can be jump-started on the 12 V side only: check the handbook.</li></ul>
<h3>Vehicle-to-load (V2L)</h3>
<p>Many EVs have a V2L outlet or adapter that gives 230 V power (often up to about 2 to 3.6 kW). It can run a fridge, lights and tools in a blackout or at camp. Plug appliances straight into it; <b>never</b> connect it to house wiring unless an electrician has fitted an approved system.</p>
<h3>When things go wrong</h3>
<ul><li><b>Breakdown or tow:</b> many EVs and hybrids must not be towed with the drive wheels on the ground. Use a tilt-tray.</li>
<li><b>Flood water:</b> don't drive through it. A flood-damaged EV battery can catch fire days later: park it outside, away from buildings.</li>
<li><b>Crash or battery fire:</b> get everyone out and well away, call 000 and tell them it's an EV. Battery fires re-light and give off toxic gas. Don't try to fight it.</li></ul>` },
{ id: 'licences', icon: '🪪', t: 'Licences and laws in Australia', k: 'driver licence heavy vehicle class LR MR HR HC MC registration conditional rego roadworthy',
body: `<ul>
<li><b>Car (C class):</b> learner, then provisional (P1 and P2 in most states), then full. Rules for each stage differ by state.</li>
<li><b>Motorcycle (R class):</b> learner and provisional riders on LAMS bikes only.</li>
<li><b>Heavy vehicles:</b> LR (light rigid, over 4.5 t GVM), MR (medium rigid, 2 axles over 8 t), HR (heavy rigid, 3 or more axles), HC (heavy combination, like a semi), MC (multi-combination, road trains and B-doubles). Each needs time on the class below and a test.</li>
<li><b>Towing:</b> a car licence lets you tow a trailer or caravan within the vehicle's and towbar's ratings. Know your GVM, GCM and tow ball download limits. Overloading is common and dangerous.</li>
<li><b>Registration:</b> anything driven on a public road must be registered and insured (CTP). Farm machinery, quads and some old vehicles can get conditional or historic registration with limits.</li>
<li><b>Modifications:</b> lift kits, big tyres and engine swaps beyond the limits in your state need engineering approval, or your insurance may not pay out.</li>
<li><b>Private land:</b> unregistered vehicles are allowed on private land with the owner's permission, but WHS laws still apply to work use.</li>
</ul>
<div class="law">Rules change. Check your state's transport department (Service NSW, VicRoads, TMR Qld, Main Roads WA, SA DIT, Transport Tas, NT MVR, Access Canberra) and the National Heavy Vehicle Regulator (NHVR) for heavy vehicles.</div>` },
{ id: 'bike', icon: '🚲', t: 'Bicycles and e-bikes: keep them rolling', k: 'bicycle bike ebike puncture tube chain brakes gears derailleur repair cycling',
body: `<p>A bike needs no fuel, carries 20 kg or more with a rack or trailer, and can be fixed with a few small tools. In a long fuel shortage it's the best machine you can own.</p>
<h3>Flat tyre</h3>
<ol><li>Open the brake if needed, undo the axle (quick release or 15 mm nuts), take the wheel out.</li>
<li>Lever one side of the tyre off with two tyre levers. Pull the tube out.</li>
<li>Find the cause: run your fingers carefully round the inside of the tyre for thorns or glass (Australian bindi and caltrop thorns are common).</li>
<li>Patch (rough up, glue, wait till tacky, press patch) or fit a new tube. Pump a little air in so it holds its shape, tuck it in, push the tyre bead back on with your thumbs.</li>
<li>Pump to the pressure on the tyre wall.</li></ol>
<h3>Regular care</h3>
<ul><li><b>Chain:</b> wipe and lube every few hundred km or after rain. Replace when stretched (a cheap chain checker tool tells you) or it wears the gears.</li>
<li><b>Brakes:</b> pads replaced before they're metal on metal. Cables: no fraying.</li>
<li><b>Bolts:</b> stem, bars, seat and wheels tight. Check before every ride: drop the bike from 10 cm and listen for rattles.</li>
<li>Carry: pump, two levers, spare tube, patch kit, multi-tool with a chain breaker, a spare chain link.</li></ul>
<h3>E-bikes</h3>
<ul><li>In Australia a legal e-bike is limited to 250 W and power assist that cuts out at 25 km/h (EN 15194 type). More powerful ones are motorbikes in law and need registration and a licence.</li>
<li>Charge on a hard surface, away from exits, with the original charger. Don't charge overnight unattended. See <a href="books.html#power/batteries">Batteries</a>.</li>
<li>A solar panel and an inverter or a 12 V e-bike charger can keep an e-bike running off-grid.</li></ul>` },
{ id: 'kit', icon: '🧰', t: 'What to carry: vehicle kits', k: 'tool kit spares kit list remote trip outback 4wd spares',
body: `<p>Carry the tools to do the jobs you know how to do, plus the spares that commonly fail on your vehicle (ask a club or forum for your model).</p>
<div data-list="carkit"></div>
<div data-list="remotekit"></div>
<div data-flow="stay"></div>
<div class="tip">Tell someone your route and when to raise the alarm. In the outback carry at least 7 litres of water per person per day (10 in extreme heat), plus 20 litres for emergencies and extra for the radiator.</div>` }
  ]
});
