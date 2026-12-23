Book.add({ id: 'rebuild', ski: 'gear', title: 'Rebuild: pre-industrial skills', icon: '⚙️', sub: 'Book 6', tile: 'Hand tools, simple machines, water and wind power, charcoal, lime, bricks, carts', wide: true,
  intro: 'If fuel, power and supply chains stop for a long time, communities fall back on the technology of the 1700s and 1800s: muscle, water, wind, wood and fire. These skills kept towns running for centuries. Each chapter covers the principle, a practical method, and the main hazards. Start small, keep records, and teach others.',
  chapters: [
{ id: 'salvage', icon: '🔩', t: 'Salvage: what to keep from the modern world', k: 'salvage scavenge scrap recycle materials steel springs bearings wire glass',
body: `<p>For years after a collapse, the most valuable resource is the material already made. Collect it before it rusts, rots or is lost.</p>
<table><tr><th>Item</th><th>Becomes</th></tr>
<tr><td>Leaf and coil springs, old files, saw blades</td><td>High-carbon steel for knives, chisels, axes, punches and springs</td></tr>
<tr><td>Mild steel: bed frames, star pickets, angle, pipe</td><td>Brackets, hinges, frames, hooks, tools that don't need an edge</td></tr>
<tr><td>Bearings, axles, gears, chains, bicycle parts</td><td>Carts, pumps, mills, hand-cranked machines</td></tr>
<tr><td>Copper wire and electric motors</td><td>Wire, small generators, magnets</td></tr>
<tr><td>Glass, mirrors, lenses</td><td>Windows, cold frames, signalling, solar cookers</td></tr>
<tr><td>Corrugated iron, roofing screws, nails</td><td>Roofs, water catchment, ovens</td></tr>
<tr><td>Tyres, inner tubes, belts, hose</td><td>Straps, seals, hinges, footwear soles, buckets</td></tr>
<tr><td>Solar panels, batteries, inverters</td><td>Small amounts of electricity for light, radio and medicine fridges for decades</td></tr>
<tr><td>Books and manuals (printed)</td><td>Knowledge: workshop manuals, farming, medical, engineering</td></tr></table>
<ul><li>Store salvage dry and sorted. Oil bright steel. Label everything.</li>
<li>Asbestos, treated timber, lead paint, batteries and chemicals are hazardous: see <a href="books.html#pro/asbestos">Asbestos</a> and handle with care.</li></ul>` },
{ id: 'machines', icon: '🛞', t: 'Simple machines: levers, pulleys, wheels, ramps, screws', k: 'simple machines lever fulcrum pulley block and tackle wheel and axle inclined plane wedge screw mechanical advantage gears',
body: `<p>Six simple machines let a few people move loads many times their own weight. The rule behind them all: you trade distance for force. Pull twice as far, and you need half the force.</p>
<ul>
<li><b>Lever:</b> a bar on a pivot (fulcrum). Force × distance from the pivot on one side balances load × distance on the other. A 2 m bar with the pivot 20 cm from a stone lifts it with about one tenth of the force.</li>
<li><b>Pulley and block and tackle:</b> one fixed pulley only changes direction. A block and tackle with 4 rope sections holding the load gives about 4 times the lifting force (less some friction). Use for lifting engines, logs and beams.</li>
<li><b>Wheel and axle:</b> a large wheel turning a small axle: windlasses, winches, capstans, cranks. A crank handle of 40 cm on a 5 cm drum gives 8 times the force.</li>
<li><b>Inclined plane (ramp):</b> pushing a load up a long gentle ramp needs much less force than lifting it straight. Used for loading carts and raising stones.</li>
<li><b>Wedge:</b> splits timber, lifts heavy objects a little at a time, holds things tight.</li>
<li><b>Screw:</b> a ramp wrapped round a shaft: presses (oil, cider, cheese), vices, lifting jacks.</li>
<li><b>Gears:</b> a small gear driving a large one turns slower with more force; the other way round gives speed. Count the teeth: ratio = driven teeth ÷ driver teeth.</li>
</ul>
<img class="fig" src="img/fig_lever.svg" alt="Lever and pivot">
<div class="warn">More force means more stored energy. Loads on levers and ropes can slip or snap back: keep people out from under raised loads and out of line with ropes under tension.</div>
<div data-calc="ma"></div>` },
{ id: 'handtools', icon: '🪓', t: 'Woodworking with hand tools', k: 'hand tools woodworking axe adze saw plane chisel auger drawknife shave horse joinery mortise tenon green woodworking',
body: `<h3>Core tools</h3>
<ul><li><b>Felling axe and broad axe</b> (squaring logs into beams), <b>adze</b> (levelling surfaces), <b>froe and mallet</b> (splitting boards, shingles and rails along the grain).</li>
<li><b>Saws:</b> crosscut (across the grain) and rip (along the grain). A two-person pit saw or frame saw cuts logs into planks.</li>
<li><b>Planes, chisels, drawknife and spokeshave</b> for shaping; <b>auger or brace and bit</b> for holes; a <b>shaving horse</b> (a foot-operated clamp bench) holds work for the drawknife.</li></ul>
<h3>Working green wood</h3>
<ul><li>Freshly cut wood splits, shaves and bends easily. Riving (splitting) follows the grain, so the parts are stronger than sawn ones.</li>
<li>Chair legs, tool handles, rakes, pegs and spoons are all made green, then dried.</li></ul>
<h3>Joints without metal</h3>
<ul><li><b>Mortise and tenon:</b> a tongue (tenon) fits a rectangular hole (mortise), locked with a wooden peg (trenail). The basis of timber-frame buildings, carts and furniture.</li>
<li><b>Draw-boring:</b> offset the peg hole slightly so the peg pulls the joint tight.</li>
<li><b>Dovetails</b> for boxes and drawers; <b>lap and halving joints</b> for frames; <b>wedged tenons</b> for handles.</li>
<li>Use a dry peg in a green joint: as the wood around it dries and shrinks, it grips tighter.</li></ul>
<p>Sharpening: see <a href="books.html#build/tools">Tools and setting out</a>.</p>` },
{ id: 'waterwheel', icon: '💧', t: 'Water wheels and water power', k: 'water wheel overshot undershot breastshot mill race head flow power millstone',
body: `<ul>
<li><b>Overshot wheel:</b> water is fed onto the top of the wheel and fills buckets; the weight turns it. The most efficient type (60 to 80%) where there's a good fall (head) of 3 m or more.</li>
<li><b>Breastshot:</b> water enters at about axle height. For medium falls.</li>
<li><b>Undershot:</b> paddles dip into a flowing stream. Works with little fall but uses only a small part of the energy.</li>
<li><b>Power:</b> roughly 9.8 × flow (litres a second) × fall (m) × efficiency watts. 50 L/s falling 3 m through a good overshot wheel gives about 1 kW: enough to grind grain, saw timber or run a workshop through belts and shafts.</li>
<li><b>Mill race:</b> a channel (leat) brings water from upstream along a gentler slope, so by the time it reaches the wheel it is higher than the stream. A sluice gate controls the flow and stops the wheel.</li>
<li><b>Uses:</b> grinding grain, sawing, hammering (trip hammers for a forge), pumping, fulling cloth, and with an alternator, electricity.</li>
</ul>
<img class="fig" src="img/fig_waterwheel.svg" alt="Overshot and undershot water wheels">
<div class="law">Taking water from a creek or building a weir needs a water licence or approval from the state, and must not block fish passage. In a long-term emergency, agree water use with everyone downstream.</div>
<div data-calc="hydro"></div>` },
{ id: 'windmill', icon: '🌬️', t: 'Windmills for pumping and grinding', k: 'windmill wind pump southern cross bore pump grinding mill sails tail vane',
body: `<ul>
<li><b>Wind pumps</b> (the classic farm windmill) drive a pump rod and piston down a bore. They work for decades with yearly greasing and new pump leathers (seals). Keep spares of leathers, rods and couplings.</li>
<li>The <b>tail vane</b> keeps the wheel facing the wind and folds it out of the wind (furls) in storms. Check the furling works before storm season.</li>
<li>A windmill pumps into a tank or dam so you have water stored for calm days: allow a week or more of storage.</li>
<li><b>Grinding and sawing</b> with wind needs a larger, slower sail mill and a way to turn the sails out of strong wind. They are complex to build: start with water power if you have a stream.</li>
<li><b>Safety:</b> lock the wheel out of the wind before climbing; falls from towers kill. Wear a harness.</li>
</ul>
<p>Wind for electricity: see <a href="books.html#power/windhydro">Wind and small hydro</a>. Water supply and quality: <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</p>` },
{ id: 'charcoal', icon: '⬛', t: 'Making charcoal', k: 'charcoal making kiln retort pit burn clamp blacksmith fuel',
body: `<p>Charcoal is wood with the water and volatile gases cooked out. It burns hotter and cleaner than wood and is the traditional fuel for forges and metal work.</p>
<h3>Drum retort method (small batches)</h3>
<ol><li>Pack a steel drum tightly with dry hardwood pieces, fit the lid (with a small vent hole).</li>
<li>Lay the drum on its side over or inside a hot wood fire.</li>
<li>Gas jets out of the vent and burns. When the gas stops (usually 2 to 4 hours), the wood has turned to charcoal.</li>
<li>Seal the vent (mud or a plug), let the drum cool completely, overnight, before opening. Opening it hot lets air in and it burns away.</li></ol>
<h3>Earth clamp (large batches)</h3>
<p>A dome of stacked wood covered with leaves and soil, lit from the centre, burning slowly for days with small vents adjusted to keep it smouldering, not flaming. Needs constant tending.</p>
<div class="danger">Charcoal making gives off carbon monoxide and other toxic gases: work outdoors, upwind. Never store fresh charcoal indoors or in big heaps until fully cold (it can reignite). Never burn charcoal inside a building or tent. Obey fire bans.</div>
<p>Uses: <a href="books.html#build/smith">Blacksmithing</a>, metal casting, cooking without smoke, water filters (crushed, rinsed charcoal in a filter, see app 2).</p>` },
{ id: 'lime', icon: '🪨', t: 'Lime: mortar, plaster and whitewash', k: 'lime burning quicklime slaked lime limestone shells kiln mortar plaster whitewash',
body: `<p>Before cement, lime held buildings together. It is made by burning limestone or sea shells.</p>
<ol><li><b>Burn:</b> limestone or shells heated to around 900°C for many hours in a kiln (a stone or brick chimney fired with wood or charcoal) become <b>quicklime</b>.</li>
<li><b>Slake:</b> quicklime added to water reacts violently and boils, becoming <b>slaked lime</b> (lime putty). Keep it covered with water: it improves over months.</li>
<li><b>Mortar:</b> 1 part lime putty to about 3 parts sharp sand. It sets slowly by absorbing carbon dioxide from the air, and stays slightly flexible: kind to soft bricks and stone.</li>
<li><b>Plaster and render:</b> lime and sand with animal hair for strength.</li>
<li><b>Whitewash:</b> thin lime putty in water. Seals and brightens walls, mildly disinfects, reflects heat.</li></ol>
<div class="danger">Quicklime and wet lime are strongly caustic: they burn skin and can blind. Eye protection, gloves, long sleeves. Add quicklime to water slowly, never water to a heap of quicklime. Keep children away.</div>` },
{ id: 'bricks', icon: '🧱', t: 'Fired bricks, tiles and simple kilns', k: 'brick making fired bricks clamp kiln clay tiles pottery kiln firing',
body: `<p>Fired brick lasts for centuries and doesn't melt in rain like mud brick (<a href="books.html#build/earth">Earth building</a>).</p>
<ol><li><b>Clay:</b> dig, soak, remove stones and roots, tread to a smooth plastic mix with a little sand.</li>
<li><b>Mould:</b> press into a sanded wooden mould, strike off the top, turn out.</li>
<li><b>Dry slowly:</b> in shade under cover for 2 to 6 weeks. Wet bricks explode in the fire.</li>
<li><b>Clamp kiln:</b> stack the dry bricks into a large block with fire tunnels at the base and gaps between bricks, cover with old bricks and mud. Fire slowly for a day (water smoking off), then hard for 2 to 4 days until the bricks glow. Seal and let it cool for several days.</li>
<li>Outer bricks are often under-fired: use them for the next clamp or for inside walls.</li></ol>
<ul><li>A well-fired brick rings when two are knocked together, and doesn't soften after soaking a day in water.</li>
<li>The same clay and kilns make roof tiles, drain pipes and pottery (pots need finer clay and slower firing).</li></ul>
<div class="warn">Kilns and clamps run for days at very high heat: build well clear of buildings and vegetation, keep watch, and never fire during fire bans.</div>` },
{ id: 'casting', icon: '🫗', t: 'Melting and casting metal (non-ferrous)', k: 'metal casting aluminium bronze brass lead melt crucible sand mould foundry',
body: `<p>Aluminium, brass and bronze can be melted in a charcoal or waste-oil furnace and cast into useful parts: bearings, bushes, pulleys, handles, fittings.</p>
<ul><li><b>Furnace:</b> a steel bucket lined with refractory (fireclay and sand), charcoal fuel, air blown in at the bottom by a blower. Aluminium melts at about 660°C, bronze around 950°C.</li>
<li><b>Crucible:</b> a thick steel pot works for aluminium; bronze and brass need a clay-graphite crucible.</li>
<li><b>Mould:</b> green sand (fine sand with a little clay and water) rammed around a wooden pattern in a two-part box, pattern removed, channels cut for metal to flow in and air to escape.</li>
<li>Pour in one steady stream. Let it cool before breaking out.</li></ul>
<div class="danger"><b>Water and molten metal explode.</b> Everything (crucible, tools, moulds, scrap) must be bone dry: pre-heat tools and scrap. Work on dry sand, never concrete (it can spall violently). Leather boots, gloves, apron, face shield, long cotton or wool clothing. Never melt galvanised, plated, painted or unknown scrap indoors: zinc, cadmium and lead fumes are toxic.</div>
<p>This chapter is for tools and machine parts only. Making weapons or ammunition is never covered.</p>` },
{ id: 'carts', icon: '🛒', t: 'Carts, wagons and wheels', k: 'cart wagon wheel wheelwright axle hub spokes handcart wheelbarrow trailer',
body: `<ul>
<li><b>Use what exists first:</b> car and trailer axles, wheels and bearings make excellent carts. A box trailer drawn by people or animals carries hundreds of kilograms on a good track.</li>
<li><b>Handcarts and wheelbarrows:</b> bicycle wheels (strong, light, easy to repair) for loads up to about 100 kg. Keep the load over the axle.</li>
<li><b>Wooden wheels</b> (if there are no salvaged ones): a hub, spokes and a rim of curved sections (felloes), bound with a hot iron tyre that shrinks tight as it cools. A specialist trade: learn from old books and practise small.</li>
<li><b>Bearings and grease:</b> axles wear fast without lubrication. Use salvaged ball bearings, or bronze or hardwood bushes greased with animal fat.</li>
<li><b>Brakes:</b> a wooden shoe pressed against the wheel by a lever, or a drag chain, for hills.</li>
</ul>` },
{ id: 'animals', icon: '🐎', t: 'Draught animals: horses, cattle and donkeys', k: 'draught animals horses bullocks oxen donkeys harness yoke collar ploughing pulling',
body: `<p>Before engines, animals pulled ploughs, carts and logs. They run on grass and breed their own replacements, but need daily care, skill and space.</p>
<ul>
<li><b>Horses:</b> fast and strong; need good feed, hoof care and a properly fitted <b>collar</b> harness (a badly fitted one causes sores and wastes their strength).</li>
<li><b>Bullocks (oxen):</b> slower, steady, cheaper to feed, worked in pairs with a wooden <b>yoke</b>. Australia's timber and farm country was opened with bullock teams.</li>
<li><b>Donkeys:</b> hardy, low feed, good pack animals and for light carts.</li>
<li><b>Training</b> takes months to years and needs experienced handlers. Start with animals already used to handling.</li>
<li><b>Work load:</b> a fit horse can pull roughly 10 to 15% of its body weight steadily all day; rest them hourly, water them often, never work lame or overheated animals.</li>
</ul>
<p>Animal husbandry, feed and health: see <a href="xapp:2/books.html">Food, Water &amp; Health</a>. Animal welfare laws still apply.</p>` },
{ id: 'rope', icon: '🪢', t: 'Making rope and cordage', k: 'rope making ropewalk twist strands fibre flax hemp sisal plastic bailing twine',
body: `<ul>
<li><b>Fibres:</b> plant fibres (flax, hemp, sisal, lomandra, inner bark of some trees), animal hair, and salvaged plastic: baling twine, bags and plastic bottles cut into strips are strong and rot-proof.</li>
<li><b>Principle:</b> twist fibres one way into yarns, twist yarns the other way into strands, twist strands the first way into rope. The opposite twists lock it together.</li>
<li><b>Simple rope twister:</b> three hooks on cranks (or a hand drill) twist three strands at once while a helper walks the "top" (a grooved wooden cone) along to lay them together.</li>
<li>Hand-made rope is much weaker than modern rated rope: never use it for lifting people or heavy loads over people.</li>
</ul>
<p>Knots and lashings: <a href="books.html#build/rope">Rope, knots and lashings</a>. Bush cordage: <a href="xapp:1/survive.html#/home">Survive &amp; Hunt</a>.</p>` },
{ id: 'priorities', icon: '📋', t: 'Priorities for the first years', k: 'priorities plan long term recovery community skills order what first',
body: `<ol>
<li><b>Water, shelter, sanitation, fire safety</b> before anything else (see <a href="xapp:2/books.html#water">Food, Water &amp; Health</a> and <a href="books.html#build/toilet">Toilets</a>).</li>
<li><b>Keep existing machines running</b> as long as possible: fuel stored carefully, spares salvaged, maintenance done. A working tractor or chainsaw saves thousands of hours.</li>
<li><b>Small reliable power:</b> solar, batteries and radio for communication, light and medicine (<a href="books.html#power/solar">Solar</a>).</li>
<li><b>Tools and a workshop:</b> collect hand tools, files, saws, axes; set up a forge (<a href="books.html#build/smith">Blacksmithing</a>).</li>
<li><b>Mechanical power:</b> water wheel or windmill for pumping and grinding.</li>
<li><b>Materials:</b> charcoal, lime and bricks for lasting buildings.</li>
<li><b>Teach and record:</b> write down what works, train apprentices, keep printed manuals. Knowledge is the hardest thing to rebuild.</li>
</ol>` }
  ]
});
