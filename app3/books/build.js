Book.add({ id: 'build', ski: 'hammer', title: 'Build & Make', icon: '🔨', sub: 'Book 5', tile: 'Huts, sheds, toilets, earth, steel, forge, leather, rope', wide: true,
  intro: 'Small builds for a household or group of up to about 20 people, with limited tools. Huts, sheds, toilets, timber, earth and steel, plus the old crafts: blacksmithing, leather, sewing and rope. Simple, strong, and fixable. Anything people will live in, anything big, and anything involving gas, fixed wiring or asbestos needs council approval and licensed people: see the pro pages.',
  chapters: [
{ id: 'plan', icon: '📐', t: 'Planning a camp or small settlement', k: 'site layout camp plan group community 20 people bushfire flood water toilets kitchen',
body: `<h3>Choosing the site</h3>
<ul><li><b>High and dry:</b> above flood level (look for debris lines in trees, ask locals), but not on an exposed ridge.</li>
<li><b>Water:</b> close enough to use, far enough to keep clean. See <a href="xapp:2/books.html#water">Food, Water &amp; Health: Water</a>.</li>
<li><b>Trees:</b> never camp or build under big gums with dead limbs ("widowmakers"). River red gums drop huge limbs without warning, even on calm days.</li>
<li><b>Sun and wind:</b> living spaces face north for winter sun; shelter from the cold south-westerly; summer shade on the west.</li>
<li><b>Bushfire:</b> clear a wide fuel-free zone around buildings, keep firefighting water and pumps, and plan two ways out. Bushfire-prone land has building rules (BAL ratings).</li>
<li><b>Access:</b> a track that works in the wet.</li></ul>
<h3>Layout for up to 20 people</h3>
<ul><li>Downhill and downwind order: water source, then living, then kitchen, then toilets and rubbish.</li>
<li>Toilets: about one for every 10 to 15 people, well away from water (see <a href="#build/toilet">Toilets</a>).</li>
<li>A shared kitchen and dining shelter with a fire-safe cooking area; food stores up off the ground and rodent-proof.</li>
<li>A workshop and tool store, a fuel store well away from sleeping areas, a first aid point.</li>
<li>Wash area with grey water going to an ornamental garden (never vegetables, fruit, herbs or edible greens) or soak pit, never straight to a creek.</li></ul>
<div class="law">Living on land, even in sheds, caravans or huts, is controlled by council planning rules. Check with your local council before you build. See <a href="books.html#pro/permits">Permits and approvals</a>.</div>
<div data-list="siteplan"></div>` },
{ id: 'tools', icon: '🪚', t: 'Tools, measuring and setting out', k: 'hand tools saw chisel plane sharpening square 3 4 5 level string line measuring',
body: `<h3>A basic build kit (no power needed)</h3>
<ul><li>Tape measure, pencil, string line, spirit level (or a clear hose filled with water as a water level), builder's square.</li>
<li>Hand saw (crosscut), bow saw, axe, hatchet, claw hammer, shovel, crowbar, post-hole digger.</li>
<li>Chisels, brace and bits or a hand drill, screwdrivers, spanners, pliers, fencing pliers, tin snips.</li>
<li>Sharpening stones and a file. A sharp tool is a safe tool.</li></ul>
<h3>Square corners: the 3-4-5 rule</h3>
<p>Mark 3 units along one side and 4 along the other. When the corner is square, the diagonal between the marks is exactly 5. Use 3, 4 and 5 m (or 6, 8 and 10 m) for big slabs. Then check: both diagonals of a rectangle are equal when it's square.</p>
<img class="fig" src="img/fig_345.svg" alt="3-4-5 square corner">
<div data-calc="square"></div>
<h3>Level</h3>
<p>A water level (clear hose full of water, no bubbles) shows the same height at both ends over any distance. Mark the water lines on posts.</p>
<h3>Sharpening</h3><ul><li>Keep the same angle (about 25° for chisels and planes, 30° for axes). Coarse stone, then fine, then strop on leather. Push the edge into the stone, don't drag it.</li></ul>` },
{ id: 'timber', icon: '🪵', t: 'Timber: choosing, cutting and joining', k: 'timber hardwood softwood treated pine h3 h4 h5 termites durability green seasoned joints notch bolt nail',
body: `<ul>
<li><b>Hardwood vs softwood:</b> Australian hardwoods (ironbark, grey box, red gum, spotted gum, jarrah, cypress is a durable softwood) are strong and many resist rot and termites. Pine is light and cheap but rots in the ground unless treated.</li>
<li><b>Treated pine levels:</b> H3 outdoors above ground, H4 in the ground, H5 in the ground in wet places or holding up a building. Cut ends need re-sealing.</li>
<li><b>Never burn treated pine.</b> The smoke and ash carry chemicals such as arsenic. Don't use it for chopping boards or garden beds for food without checking the treatment type.</li>
<li><b>Termites:</b> keep timber off the ground (metal stirrups on concrete), use durable species or H4/H5 in the ground, leave a gap you can inspect, and check yearly.</li>
<li><b>Green timber</b> is easier to cut and nail but shrinks and twists as it dries. Build loose joints tight later, or let it season (about a year per 25 mm of thickness, stacked with spacers, under cover).</li>
</ul>
<h3>Joints that work with few tools</h3>
<ul><li><b>Bolted lap joint:</b> overlap two pieces, drill through, bolt with big washers. Strong and simple.</li>
<li><b>Notch (housing):</b> cut a notch so a beam sits in a post. Takes the load in wood, not nails.</li>
<li><b>Lashing:</b> for poles. See <a href="#build/rope">Rope and lashings</a>.</li>
<li><b>Nails:</b> at an angle (skew nailing) holds better. Pre-drill hardwood or it splits.</li>
<li><b>Bracing:</b> a rectangle folds over; a triangle can't. Every frame needs diagonal braces.</li></ul>
<img class="fig" src="img/fig_brace.svg" alt="Triangles make frames rigid">
<div class="warn">Felling trees is one of the most dangerous jobs there is. See <a href="books.html#land/heavy">Heavy and odd machines (chainsaws)</a> and get trained.</div>` },
{ id: 'hut', icon: '🛖', t: 'Huts: pole frame and slab huts', k: 'hut cabin bush hut slab hut pole frame shelter build small house',
body: `<p>The traditional Australian bush hut is a pole or post frame with walls of split slabs, corrugated iron, or earth, and an iron roof. A 4 × 5 m hut sleeps 4 to 6.</p>
<ol>
<li><b>Set out</b> the rectangle with string and pegs, square it with 3-4-5.</li>
<li><b>Posts:</b> durable hardwood or H5 treated, about 150 mm across, in holes at least 600 to 900 mm deep, every 2 to 3 m. Tamp the soil back in layers (or set in concrete). Char or tar the in-ground part of untreated posts to slow rot.</li>
<li><b>Top plates:</b> beams along the tops of the posts, notched in and bolted.</li>
<li><b>Rafters:</b> at about 600 to 900 mm centres, sloping at least 5° for corrugated iron (steeper sheds rain better: 10° to 15°).</li>
<li><b>Braces:</b> diagonal braces at every corner from post to plate.</li>
<li><b>Roof:</b> purlins across the rafters, then iron. See <a href="#build/roof">Roofs</a>.</li>
<li><b>Walls:</b> slabs or boards nailed to rails, iron sheets, or infill with earth. Leave a vent high on each end wall for hot air to escape.</li>
<li><b>Floor:</b> rammed earth or gravel is fine for a shed; raised timber or concrete keeps it drier for living.</li>
</ol>
<img class="fig" src="img/fig_hut.svg" alt="Pole-frame hut with braces">
<div class="tip">Wide verandas keep sun and rain off the walls. Most rot starts where water sits.</div>
<div class="law">A hut for people to sleep or live in usually needs council approval and must meet the building code for its use, including bushfire rules. See <a href="books.html#pro/permits">Permits</a>.</div>` },
{ id: 'shed', icon: '🏚️', t: 'Sheds and lean-tos', k: 'shed lean to carport pole shed workshop shelter roof framing bracing',
body: `<ul>
<li><b>Lean-to:</b> the quickest roof: one high side against a wall or tall posts, one low side. Good for firewood, vehicles and a workshop.</li>
<li><b>Pole shed:</b> a row of posts each side, beams, trusses or rafters, roof. Open sides, or clad later.</li>
<li><b>Kit sheds</b> (steel) come engineered for your wind region and include the paperwork councils want. Follow the footing sizes exactly.</li>
<li><b>Wind is the big load:</b> roofs lift off more often than they fall in. Tie rafters to beams and beams to posts with metal straps or bolts at every joint. Open-sided sheds catch wind like a sail.</li>
<li>Gutters and a tank turn a shed roof into a water supply. See <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</li>
</ul>
<div data-flow="build"></div>
<div class="law">Small garden sheds are often exempt from approval if under a set size and height and away from boundaries; the limits differ by state and council (commonly around 10 to 20 m²). Bigger sheds need approval and engineering.</div>` },
{ id: 'earth', icon: '🧱', t: 'Building with earth: mud brick, rammed earth, cob', k: 'mud brick adobe rammed earth cob earth building soil test clay sand straw',
body: `<p>Earth is free, fireproof, keeps temperatures steady, and has been used in Australia since the first settler huts.</p>
<h3>Test your soil</h3>
<ul><li><b>Jar test:</b> half fill a jar with soil, top up with water and a pinch of salt, shake, let it settle a day. Layers: gravel and sand at the bottom, silt, then clay on top. Good brick soil has roughly 15 to 30% clay, most of the rest sand.</li>
<li><b>Sausage test:</b> roll a damp sausage; if it bends without cracking and holds when dangled 100 to 150 mm, there's enough clay.</li>
<li>Too much clay cracks: add sand. Too little: add clay or a little cement.</li></ul>
<img class="fig" src="img/fig_jartest.svg" alt="Soil jar test layers">
<h3>Mud bricks (adobe)</h3>
<ol><li>Mix soil, water and chopped straw or dry grass into a stiff mud (tread it).</li>
<li>Press into wooden moulds (around 300 × 250 × 125 mm), lift the mould, and leave on flat ground.</li>
<li>Dry in shade for a few days, then stand on edge; fully dry in about 4 weeks.</li>
<li>Lay with mud mortar of the same soil. Walls need a stone or concrete footing and a damp-proof layer so ground water doesn't rise into them.</li></ol>
<h3>Rammed earth</h3><p>Damp soil (often with 5 to 10% cement) rammed hard in layers inside formwork. Very strong and durable. Needs heavy formwork and lots of ramming.</p>
<h3>Cob</h3><p>Wet balls of clay, sand and straw built up by hand into thick walls, no moulds. Slow, sculptural, good for ovens and small buildings.</p>
<div class="tip">Earth walls need "a good hat and good boots": a wide roof overhang and a raised footing. Water is their only real enemy.</div>
<div class="law">Earth houses can be approved, but need an engineer's design for walls that carry loads. Small garden walls and ovens are simpler.</div>` },
{ id: 'roof', icon: '🏠', t: 'Roofs, gutters and walls', k: 'corrugated iron roof screws purlins pitch overlap gutter downpipe flashing thatch roofing',
body: `<h3>Corrugated iron</h3>
<ul><li>Lay sheets starting from the end away from the prevailing weather, so laps face away from the wind.</li>
<li>Side lap: one and a half corrugations. End laps (if needed): at least 150 mm on low slopes.</li>
<li>Screw through the <b>crests</b> (high ribs) on roofs, using roofing screws with rubber washers, into every purlin. Walls are screwed in the valleys.</li>
<li>Low pitch rule for corrugated: at least 5°. Steeper sheds rain and debris better.</li>
<li>Don't mix metals: copper or lead flashing with galvanised or Zincalume causes corrosion. Sweep off drill swarf (it rusts and stains).</li>
<li>Wear soft-soled shoes, walk on the purlin lines, and use fall protection. Falls from roofs are a major cause of death in home building.</li></ul>
<img class="fig" src="img/fig_roofscrew.svg" alt="Screws through the crests">
<h3>Gutters</h3><ul><li>Fall of at least 1 in 500 toward the downpipe (1 in 200 is better). One downpipe for every 12 m or so of gutter.</li>
<li>Leaf guards and a first-flush diverter if collecting drinking water.</li></ul>
<h3>No iron?</h3><ul><li>Thatch: bundles of long grass or reeds tied to battens in overlapping rows, at least 45° pitch. A big fire risk in bushfire country.</li>
<li>Bark, shingles split from straight-grained timber, or tarps over a steep pole frame.</li></ul>
<div data-flow="asb"></div>
<div class="danger">Old sheds and houses (built before 1990) may have asbestos sheeting, roofs or gutters. Don't drill, cut, sand, water-blast or break them. See <a href="books.html#pro/asbestos">Asbestos</a>.</div>` },
{ id: 'toilet', icon: '🚽', t: 'Toilets: long drops and composting', k: 'toilet long drop pit latrine composting toilet sanitation waste septic',
body: `<p>Bad toilets make people sick faster than almost anything else. Put them in the right place and keep them clean.</p>
<ul>
<li><b>Where:</b> at least 50 m from any creek, dam, well, bore or tank (100 m is better), downhill and downwind of camp and the kitchen. Pit bottom at least 1 m above the water table.</li>
<li><b>Long drop:</b> dig a pit about 1 to 2 m deep, line the top 300 mm with timber or tyres so it doesn't collapse, build a fly-proof seat and lid, and a vent pipe painted black (it heats and draws the smell up). A fly screen on the vent top traps flies.</li>
<li>After each use, add a scoop of ash, dry soil or sawdust. It cuts smell and flies.</li>
<li>When it's within 300 to 500 mm of the top, fill it with soil, mound it, and dig a new one.</li>
<li><b>Composting toilet:</b> a bin or chamber, cover material each use, a urine diverter keeps it dry. Rest each full bin for at least a year before using the compost on non-food trees.</li>
<li><b>Hand washing:</b> soap and water at every toilet. A "tippy tap" (a hanging container tipped by a foot pedal) works without plumbing.</li>
</ul>
<img class="fig" src="img/fig_longdrop.svg" alt="Long-drop toilet cross-section">
<p>For hygiene and illness, see <a href="xapp:2/books.html">Food, Water &amp; Health</a>.</p>
<div class="law">Permanent toilets and wastewater systems on private land need council approval. Composting toilets must be an approved type in most councils. Septic and plumbing is licensed plumbing work.</div>` },
{ id: 'concrete', icon: '🪨', t: 'Concrete, footings and stone', k: 'concrete mix cement sand gravel ratio footing slab curing stone wall dry stone',
body: `<ul>
<li><b>General mix by volume:</b> 1 cement : 2 sand : 3 gravel (aggregate), plus just enough water to make it workable. Too much water makes weak concrete.</li>
<li>Pre-mixed bags are easiest for small jobs: about 108 bags of 20 kg make 1 m³.</li>
<li><b>Footings:</b> dig to firm ground below topsoil. Post footings are commonly 300 to 450 mm across and 600 to 900 mm deep for small sheds and verandas (follow the engineer or kit plans).</li>
<li><b>Curing:</b> keep it damp and covered for at least 7 days. Concrete that dries fast in the sun cracks and stays weak.</li>
<li><b>Safety:</b> wet cement is strongly alkaline and burns skin. Wear gloves, long sleeves, eye protection and boots. Wash off with water quickly. Dust: P2 mask.</li>
<li><b>Dry stone walls:</b> big stones at the bottom, each wall face leaning slightly inward, stones laid so each covers the joint below ("one over two, two over one"), long tie stones through the wall every metre.</li>
</ul>
<div data-calc="concrete"></div>` },
{ id: 'steel', icon: '🔩', t: 'Steel and metalwork', k: 'steel cut drill bolt angle grinder hacksaw tap die thread fabrication sheet metal rivet',
body: `<ul>
<li><b>Cutting:</b> hacksaw (blade teeth point forward, use the full stroke), angle grinder with a cutting disc (guard on, never stand in line with the disc, face shield, ear protection), oxy or plasma for heavy plate.</li>
<li><b>Drilling:</b> centre-punch first, small pilot hole, then full size. Slow speed and cutting oil for big holes. Clamp the work: a drill bit that grabs spins thin metal like a blade.</li>
<li><b>Joining:</b> bolts (use high-tensile grade 8.8 for anything structural, with washers), pop rivets for sheet, welding (see <a href="books.html#land/weld">Welding</a>).</li>
<li><b>Threads:</b> taps cut inside threads, dies cut outside threads. Drill the right tap size, go half a turn forward, quarter back to break chips.</li>
<li><b>Rust:</b> wire brush, rust converter, primer, paint. Galvanised steel lasts decades outside.</li>
<li><b>Sheet metal:</b> score and bend over a hard edge; fold edges over (hem) so they're not sharp.</li>
<li><b>Salvage:</b> old farm machinery, bed frames, star pickets, water pipe, leaf springs and railway steel are all useful stock.</li>
</ul>` },
{ id: 'smith', icon: '⚒️', t: 'Blacksmithing basics', k: 'blacksmith forge anvil hammer tongs heat colours quench temper hardening spring steel tools',
body: `<p>A forge lets you make and fix hooks, hinges, brackets, chisels, punches and other tools from scrap steel.</p>
<h3>Set-up</h3>
<ul><li><b>Forge:</b> a fire pot of brick or a steel drum lined with clay, with air blown in from below (a hand blower, a hair dryer, or bellows). Fuel: blacksmith's coal, or charcoal you make.</li>
<li><b>Anvil:</b> a real anvil, or a heavy block of steel or a chunk of railway line on a stump at knuckle height.</li>
<li><b>Hammer:</b> 1 to 1.5 kg cross-pein. <b>Tongs</b> that grip the stock firmly. A bucket of water and a bucket of oil (canola works) for quenching.</li></ul>
<h3>Heat colours (seen in shade)</h3>
<ul><li>Dull red: too cold to work much. Bright cherry to orange: good working heat. Yellow: heavy shaping. White and sparking: burning the steel; it's ruined.</li></ul>
<h3>Basic moves</h3><ul><li><b>Drawing out:</b> hammer to make it longer and thinner. <b>Upsetting:</b> hammer the end to make it thicker. <b>Bending</b> over the anvil horn. <b>Punching</b> holes hot. <b>Twisting</b> in a vice.</li></ul>
<h3>Hardening and tempering a tool</h3>
<ol><li>Use high-carbon steel (old files, leaf springs, coil springs).</li><li>Heat until a magnet no longer sticks, then quench in warm oil.</li><li>It's now hard but brittle. Clean it bright, then heat gently from the back and watch the colours run: straw for cutting edges, bronze for punches and chisels, blue for springs. Quench when the edge hits the colour.</li></ol>
<div class="warn">Safety glasses, leather apron, cotton clothes, closed shoes. Never heat galvanised or plated steel (toxic fumes). Hot steel looks just like cold steel: treat everything on the anvil as hot. Total fire ban days: no forge.</div>` },
{ id: 'leather', icon: '🥾', t: 'Leatherwork and simple tanning', k: 'leather tanning hide bark tan brain tan stitching saddle stitch awl rawhide belt sheath repair',
body: `<h3>Simple tanning</h3>
<ol><li><b>Flesh:</b> scrape all fat and meat off the hide straight away, over a smooth log.</li>
<li><b>Salt:</b> rub in plenty of salt and fold flesh-side in to cure for a few days (stops it rotting).</li>
<li><b>Dehair</b> (for leather): soak in wood-ash and water until the hair slips, then scrape. Rinse well.</li>
<li><b>Bark tanning:</b> soak in tannin liquid made by boiling bark (Australian wattle bark was the main tannin source for over a century). Start weak, move to stronger liquid over weeks to months until the colour goes right through.</li>
<li><b>Or brain/egg tanning:</b> rub in emulsified brain or egg yolk, then work and stretch it while it dries (this is what makes it soft), then smoke it so it doesn't go hard when wet.</li>
<li>Oil and work the finished leather.</li></ol>
<p><b>Rawhide</b> (just scraped and dried, not tanned) is great for lashings, hinges and binding: it shrinks tight as it dries.</p>
<h3>Stitching</h3><ul><li><b>Saddle stitch:</b> punch or awl a line of holes, then one waxed thread with a needle on each end, both passing through each hole from opposite sides. If one stitch breaks, the seam holds.</li>
<li>Use a stitching groove so the thread sits below the surface and doesn't wear.</li>
<li>Repair boots and straps with rivets or saddle stitching; contact cement for soles.</li></ul>` },
{ id: 'sew', icon: '🧵', t: 'Sewing, mending and canvas', k: 'sewing needle thread stitches patch canvas tent repair darning sail palm button',
body: `<ul>
<li><b>Running stitch:</b> in and out, quick tacking. <b>Backstitch:</b> each stitch goes back over the last: strong seams by hand.</li>
<li><b>Whip stitch:</b> over the edge, joining two edges. <b>Blanket stitch:</b> stops edges fraying.</li>
<li><b>Darning:</b> weave thread across a hole one way, then the other way through it.</li>
<li><b>Patches:</b> cut a patch 25 mm bigger than the hole all round, round the corners (square corners peel), fold the edges under, stitch round.</li>
<li><b>Canvas and tents:</b> use a sail needle, waxed polyester thread, and a sailmaker's palm to push the needle. Patch both sides on big tears. Seam-seal afterwards.</li>
<li><b>Tarp and tent holes:</b> a stick-on repair tape is a fine field fix. Eyelets torn out: sew on a webbing loop.</li>
<li>Keep a kit: needles of all sizes, strong thread, buttons, safety pins, patches, a seam ripper, small sharp scissors.</li>
</ul>` },
{ id: 'rope', icon: '🪢', t: 'Rope, knots and lashings for building', k: 'rope knots bowline clove hitch truckies hitch sheet bend lashing square lashing tripod pole frame rigging',
body: `<table><tr><th>Knot</th><th>Use</th></tr>
<tr><td><b>Bowline</b></td><td>A fixed loop that won't slip or jam: tying around posts, rescue loops.</td></tr>
<tr><td><b>Clove hitch</b></td><td>Starting and finishing lashings, quick tie to a pole.</td></tr>
<tr><td><b>Round turn and two half hitches</b></td><td>Tying a rope under load to a post or ring.</td></tr>
<tr><td><b>Truckie's hitch</b></td><td>Pulling a load or tarp line really tight (3:1 pull).</td></tr>
<tr><td><b>Sheet bend</b></td><td>Joining two ropes, even of different sizes.</td></tr>
<tr><td><b>Figure-eight</b></td><td>A stopper knot so a rope can't pull through.</td></tr>
<tr><td><b>Prusik</b></td><td>A loop that grips another rope when loaded and slides when not.</td></tr></table>
<p>The reef knot is for bandages and bundles only, never for joining ropes that take a load.</p>
<h3>Lashings</h3>
<ul><li><b>Square lashing:</b> joins two poles at right angles. Clove hitch on the upright, wrap round the poles 3 to 4 times, then "frap" (wrap between the poles) 2 to 3 times to tighten, finish with a clove hitch.</li>
<li><b>Diagonal lashing:</b> where braces cross and want to spring apart.</li>
<li><b>Shear lashing:</b> two poles side by side opened into an A-frame; three poles make a tripod for lifting or a shelter.</li></ul>
<img class="fig" src="img/fig_lashing.svg" alt="Square lashing steps">
<ul><li>Rope loses strength with knots (often 30 to 50%), sun, chemicals and age. Never use old rope for lifting people.</li>
<li>Natural fibre cordage for small jobs: see <a href="xapp:1/survive.html#/home">Survive &amp; Hunt</a>.</li></ul>` },
{ id: 'fence', icon: '🚧', t: 'Fences and gates', k: 'fence fencing strainer post star picket wire barbed electric fence gate stay tensioner dividing fence',
body: `<h3>A plain wire stock fence</h3>
<ol><li><b>Strainer assemblies</b> at each end and every corner: a big post (150 to 200 mm hardwood or H4 treated), deep (about 1 m), with a diagonal stay or a box brace. The strainers hold all the tension: if they move, the fence sags.</li>
<li>Run a string line between strainers. Posts or star pickets every 4 to 6 m, with timber posts every 4th or 5th for strength.</li>
<li>Run the wires out, tie off at one strainer, tension at the other with a wire strainer (monkey strainer) and tie off. Don't over-tighten: plain wire is usually tensioned until it "sings" gently.</li>
<li>Clip wires to the pickets with tie wire.</li></ol>
<img class="fig" src="img/fig_strainer.svg" alt="Fence strainer assembly">
<ul><li><b>Knots for wire:</b> the figure-eight knot (joins), the double-loop (strainer ties). Wear gloves and eye protection: tensioned wire that breaks whips back.</li>
<li><b>Barbed wire:</b> only on the top strand for cattle; never where horses or people run. Avoid it in wildlife areas (gliders and bats get caught).</li>
<li><b>Electric fences:</b> energiser, a good earth (several earth stakes in damp ground), insulators, warning signs where people walk. Use only approved energisers.</li></ul>
<h3>Gates</h3><ul><li>Hang on a strainer-strength post. Gate hinges set so it swings level and doesn't drag. A diagonal brace on a timber gate goes from the bottom hinge side up to the top latch side.</li></ul>
<div class="law">Boundary (dividing) fences between neighbours fall under each state's dividing fences law: usually costs are shared and you must give written notice before building. Check before you dig: <b>Before You Dig Australia (1100)</b>.</div>` },
{ id: 'frame', icon: '🧱', t: 'Stud walls and timber framing basics', k: 'stud wall frame noggings top plate bottom plate lintel opening cladding framing',
body: `<p>For sheds, bunk rooms and internal walls that don't hold up the roof. Load-bearing and house framing must follow the building code and approval (see <a href="books.html#pro/structural">Structural work</a>).</p>
<ul>
<li><b>Parts:</b> a bottom plate on the floor, a top plate, vertical studs between them, and short horizontal noggings between studs halfway up to stop them twisting.</li>
<li><b>Stud spacing:</b> 450 mm or 600 mm centres, to suit the sheet size of the lining (2,400 × 1,200 mm sheets fit both).</li>
<li><b>Openings:</b> a door or window needs a lintel (a deeper beam) over it, sitting on short jack studs beside full-height studs.</li>
<li><b>Build flat, stand up:</b> nail the frame together on the floor, stand it up, plumb it with a level, brace it, then fix to the floor and ceiling or roof.</li>
<li><b>Brace it:</b> a metal strap brace or a sheet of ply on one bay stops the wall racking sideways.</li>
<li><b>Fixing to concrete:</b> masonry anchors or Dynabolts through the bottom plate, with a damp-proof strip under it. Termite-resistant timber or barriers.</li>
<img class="fig" src="img/fig_studwall.svg" alt="Stud wall frame">
<li><b>Cladding:</b> fibre cement, ply, weatherboards or iron outside; insulation between studs; lining inside.</li>
</ul>` },
{ id: 'paint', icon: '🎨', t: 'Rust, paint and protecting materials', k: 'rust paint primer galvanised timber oil sealing corrosion protection maintenance',
body: `<h3>Steel</h3><ul><li>Rust grows under paint: wire-brush or grind back to clean metal, treat leftover rust with a rust converter, prime with a zinc-rich or metal primer, then two top coats.</li>
<li>Galvanised steel: wash, lightly scuff, use a primer made for galvanised before painting (normal paint peels off it).</li>
<li>Keep dissimilar metals apart (copper on galvanised, steel screws in aluminium) or they corrode each other. Use matching fasteners or insulating washers.</li></ul>
<h3>Timber</h3><ul><li>Outdoor timber lasts longest kept dry: overhangs, gaps under posts, ends sealed.</li>
<li>Oils (decking oil, linseed) soak in and need redoing every 1 to 2 years. Paint lasts longer but must be kept intact.</li>
<li>Prime bare timber, especially end grain and knots.</li></ul>
<h3>Safety</h3><ul><li>Old paint (pre-1970s houses, old boats and machinery) may contain lead: don't sand or burn it off without precautions; wet-scrape and use a P2 mask, keep kids away.</li>
<li>Solvent paints: ventilation, no flames. Store rags soaked in linseed oil spread flat to dry or in water: they can self-ignite.</li></ul>` },
{ id: 'climate', icon: '🌡️', t: 'Keeping cool and warm: insulation and shade', k: 'insulation shade heat cool warm ventilation sarking roof colour passive solar thermal mass',
body: `<ul>
<li><b>Roof first:</b> most summer heat comes through the roof. Reflective foil (sarking) under the iron plus bulk insulation (batts) in the ceiling makes the biggest difference. A light-coloured roof runs much cooler.</li>
<li><b>Shade the west and the north:</b> wide eaves on the north block high summer sun but let low winter sun in. Shade cloth, trees or a veranda on the west wall stop the hot afternoon sun.</li>
<li><b>Let heat out:</b> vents high in end walls or a roof vent let hot air escape; open low windows on the cool side at night (cross-ventilation).</li>
<li><b>Thermal mass:</b> concrete floors, earth or brick walls soak up heat by day and release it at night. Great with good shade and night air in summer, and with winter sun on them.</li>
<li><b>Seal gaps:</b> draughts around doors and windows can lose more heat than walls. Weather strips are cheap.</li>
<li><b>Sheds:</b> anti-condensation blanket under the iron stops "rain" dripping off the inside of the roof on cold mornings.</li>
<li><b>Insulation safety:</b> glasswool itches and the dust is an irritant: gloves, long sleeves, P2 mask. Keep insulation clear of downlights and flues (fire risk). Don't go in the roof near wiring you can't see: see <a href="books.html#pro/electrical">Electrical</a>.</li>
</ul>` },
{ id: 'workshop', icon: '🧰', t: 'Setting up a basic workshop', k: 'workshop bench vice tools storage shed layout safety first aid extinguisher',
body: `<ul>
<li><b>Bench:</b> solid, heavy and at about hip height (roughly 900 mm), with a big engineer's vice at one corner and a woodwork vice if you do timber.</li>
<li><b>Light and power:</b> good light over the bench; enough power outlets on a safety switch (installed by an electrician) so leads don't snake across the floor.</li>
<li><b>Tool storage:</b> a pegboard or shadow board shows when something is missing. Sharp tools stored with guards.</li>
<li><b>Fire:</b> an ABE dry-powder extinguisher by the door, a metal bin for oily rags, flammables in a metal cabinet away from the grinder and welder.</li>
<li><b>First aid kit</b> and an eye-wash bottle on the wall, near the door.</li>
<li><b>Hearing, eyes, lungs:</b> muffs, safety glasses and P2 masks hung where you see them. Most workshop injuries are eyes and fingers.</li>
<li><b>Layout:</b> clean (woodwork, electronics) and dirty (grinding, welding) areas apart; sparks travel metres.</li>
<li><b>Key spares</b> to stock: bolts and nuts in common sizes, hose clamps, cable ties, wire, fuses, tape, epoxy, a range of drill bits, grinding and cutting discs.</li>
</ul>` },
{ id: 'stove', icon: '🔥', t: 'Wood heaters, stoves and chimneys', k: 'wood heater stove chimney flue creosote carbon monoxide fireplace cooking range clearance spark arrestor',
body: `<div class="law">In Australia a wood heater must be an approved, tested model and installed to the standard (AS/NZS 2918), with clearances to walls, a hearth and the right flue height. Most councils need approval or a certificate from a qualified installer. Your insurer will want it too.</div>
<h3>Safe use</h3>
<ul><li><b>Dry wood only</b> (seasoned at least a year, under 20% moisture). Wet wood smokes, wastes heat and lines the flue with tar (creosote) that catches fire.</li>
<li>Burn hot with enough air; don't damp it right down overnight to smoulder.</li>
<li><b>Clean the flue</b> at least once a year, before winter. A chimney fire roars and glows: shut the air control, get out, call 000.</li>
<li>Fit a <b>smoke alarm and a carbon monoxide alarm</b>. Headache, dizziness and nausea while the stove is on: get to fresh air.</li>
<li>Keep 1 m clear in front: no drying clothes or firewood against it.</li>
<li>Ash: into a metal bucket with a lid, outside, for at least 3 days. Hot ash in a bin burns houses down.</li></ul>
<h3>Camp and off-grid cooking fires</h3>
<ul><img class="fig" src="img/fig_rocket.svg" alt="Rocket stove">
<li>Use a stone or steel fire ring on bare ground, 3 m clear of anything that burns, never under trees or tarps.</li>
<li>A <b>rocket stove</b> (an insulated L-shaped burn tube) cooks with a handful of sticks and makes little smoke.</li>
<li>Spark arrestors on chimneys in bushfire country. Obey total fire bans: they include outdoor fires and many stoves.</li>
<li>Never bring a barbecue, camp stove or charcoal inside a tent, caravan or house: carbon monoxide kills.</li></ul>` },
{ id: 'furniture', icon: '🪑', t: 'Simple furniture and fixtures', k: 'bed table bench shelves furniture bush furniture rack hooks camp kitchen',
body: `<ul>
<li><b>Beds:</b> a pole frame with canvas slung between, or a timber frame with rope webbing. Up off the ground keeps you away from cold, damp and crawlies.</li>
<li><b>Tables and benches:</b> a trestle (two A-frames and a top) packs flat. Make tops from planks with battens screwed underneath across the grain.</li>
<li><b>Shelves:</b> boards on brackets, or hung from rafters with wire. Keep food on shelves with metal legs standing in tins of water to stop ants.</li>
<li><b>Hooks and racks:</b> forked branches, bent steel, or bolts with the heads cut off.</li>
<li><b>Camp kitchen:</b> bench at elbow height, wash-up bowls, a fly-proof food safe (a frame covered with fly screen), a fire-safe cooking area with clearance from walls.</li>
</ul>
<h3>Make it last</h3><ul><li>Seal end grain and keep legs off wet floors (a small block or cap on each leg).</li><li>Drawboard joints and pegs outlast screws in green timber.</li><li>Pallet timber is free, but avoid pallets stamped "MB" (methyl bromide fumigated). "HT" (heat treated) is fine.</li></ul>
<h3>Quick builds</h3><ul><li><b>Bunk:</b> two ladders as end frames, rails bolted between, a slatted base. Sleeps two in the floor space of one.</li>
<li><b>Fold-down bench:</b> a board hinged to a wall with a drop leg: a workspace that disappears.</li><li><b>Hanging food safe:</b> a frame and fly screen hung from a rafter on wire, out of reach of rats and ants.</li></ul>` }
  ]
});
