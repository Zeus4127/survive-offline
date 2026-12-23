Book.add({ id: 'craft', ski: 'people', title: 'Crafts: cloth, leather, soap, pottery, glass', icon: '🧶', sub: 'Book 7', tile: 'Spinning, weaving, clothing, tanning, shoes, soap, candles, pottery, glass', wide: true,
  intro: 'The household and village crafts that clothed, cleaned and equipped people before factories. Most need patience more than equipment. Start with salvaged materials (fabric, thread, glass, wax) and learn the full process while those last.',
  chapters: [
{ id: 'fibres', icon: '🐑', t: 'Fibres: wool, flax, hemp, cotton and salvage', k: 'fibre wool fleece flax linen hemp cotton alpaca shearing scouring carding retting',
body: `<table><tr><th>Fibre</th><th>From</th><th>Preparing it</th></tr>
<tr><td><b>Wool</b></td><td>Sheep (alpaca, goat and dog hair also spin)</td><td>Shear, skirt off dirty edges, scour (wash gently in hot soapy water without agitating or it felts), dry, then card or comb.</td></tr>
<tr><td><b>Flax (linen)</b></td><td>Flax plants, pulled not cut, at the end of flowering</td><td>Ret (rot the stems in dew or water for 1 to 3 weeks until the fibres separate), dry, break the woody core, scutch and hackle (comb) out the long fibres.</td></tr>
<tr><td><b>Hemp</b></td><td>Industrial hemp (licence needed to grow in Australia)</td><td>Similar to flax; coarser, very strong: rope, sacking, canvas.</td></tr>
<tr><td><b>Cotton</b></td><td>Cotton bolls (warm climates)</td><td>Remove seeds (by hand or a roller gin), card into rolls.</td></tr>
<tr><td><b>Salvage</b></td><td>Old clothes, sheets, tarps</td><td>Unpick seams, reuse cloth; unravel knitted items for yarn; cut T-shirts and bags into strips for rag rugs and cord.</td></tr></table>
<ul><li><b>Carding</b> brushes fibres parallel between two wire-toothed paddles (hand cards) into a soft rolag ready to spin.</li>
<li>Store clean fibre dry, with cedar, lavender or wormwood against moths.</li></ul>` },
{ id: 'spin', icon: '🧵', t: 'Spinning yarn: drop spindle and wheel', k: 'spinning drop spindle spinning wheel yarn twist ply plying wool',
body: `<p>Spinning twists short fibres into a continuous thread. The twist is what holds it together.</p>
<h3>Drop spindle (easy to make, very portable)</h3>
<ul><li>A stick about 30 cm long through a weight (whorl) such as a wooden disc, a stone with a hole, or an old CD stack, with a hook or notch at the top.</li>
<li>Tie a starter yarn on, overlap it with a wisp of fibre, spin the spindle clockwise and let it hang.</li>
<li>Draft: pinch the fibre supply with one hand, pull out a thin even amount with the other, then let the twist run up into it. Wind the finished yarn onto the shaft and repeat.</li></ul>
<img class="fig" src="img/fig_spindle.svg" alt="Drop spindle">
<h3>Spinning wheel</h3><p>A foot treadle turns a large wheel that drives the bobbin fast: several times quicker than a spindle. Worth building or salvaging for a community.</p>
<h3>Plying</h3><p>Twist two spun singles together in the opposite direction (anticlockwise). Plied yarn is balanced (doesn't kink) and stronger: use it for knitting and sewing thread.</p>
<p>Set the twist by soaking the skein in warm water and hanging it to dry with a light weight.</p>` },
{ id: 'weave', icon: '🧺', t: 'Weaving cloth: simple looms', k: 'weaving loom warp weft heddle backstrap loom frame loom tablet weaving cloth',
body: `<ul><li><b>Warp:</b> the threads held tight lengthways on the loom. <b>Weft:</b> the thread passed across, over and under the warp.</li>
<li><b>Frame loom:</b> a wooden rectangle with nails or notches top and bottom; wind the warp around it. Good for squares, blankets (sew squares together) and learning.</li>
<li><b>Rigid heddle loom:</b> a slotted board with holes lifts every second warp thread at once, so the weft passes in one throw. Weaves scarves, towels and fabric up to its width.</li>
<li><b>Backstrap loom:</b> the warp is tied to a post at one end and a strap around your back at the other; you control tension by leaning. Needs almost no wood.</li>
<li><b>Floor loom:</b> treadles lift sets of warp threads for wide cloth and patterns. A big build, but a village with one can make all its cloth.</li>
<li>Beat each weft row firmly into place with a comb or beater. Leave weft slightly loose at the edges or the cloth pulls in.</li>
<li><b>Finishing:</b> tie or hem the warp ends; wash wool cloth gently to full (thicken) it.</li></ul>
<p>Knitting and crochet need only needles or a hook (carved from wood, bone or wire) and make warm, stretchy garments directly from yarn.</p>` },
{ id: 'clothes', icon: '👕', t: 'Making and mending clothes', k: 'sewing clothes pattern shirt trousers patch darn hand sewing treadle machine',
body: `<ul>
<li><b>Patterns from old clothes:</b> unpick a worn garment that fits, lay the pieces flat on paper or cloth, trace around them adding seam allowance (1 to 1.5 cm). Label each piece.</li>
<li><b>Cut on the grain:</b> keep the lengthways threads running down the body and legs, or the garment twists.</li>
<li><b>Seams:</b> back stitch by hand for strength; flat-felled seams (folded over and stitched twice) for work clothes and canvas.</li>
<li><b>Treadle sewing machines</b> need no power: salvage and maintain one (oil, needles, belts). One machine can clothe a village.</li>
<li><b>Mending:</b> patch early, darn socks and knits, re-sew seams before they split further, turn worn collars. See <a href="books.html#build/sew">Sewing basics</a>.</li>
<li><b>Layers</b> beat one thick garment: wool next to skin stays warm when wet; a windproof outer layer.</li>
<li><b>Work gloves, hats, aprons</b> from canvas and leather prevent many injuries.</li>
</ul>` },
{ id: 'dye', icon: '🎨', t: 'Natural dyes', k: 'dye dyeing natural dyes mordant alum eucalyptus leaves onion skins indigo colour fabric',
body: `<ul>
<li><b>Mordant first:</b> most plant dyes need a mordant to bind to fibre. Alum (potassium aluminium sulfate) is the safest common one: about 10 to 15% of the dry fibre weight, simmered with the fibre for an hour.</li>
<li><b>Eucalyptus leaves</b> give reds, oranges, yellows and browns on wool (varies by species; Eucalyptus cinerea is famous for rust reds). Simmer leaves for an hour, strain, add mordanted wool, simmer gently.</li>
<li><b>Onion skins:</b> golden yellow to orange. <b>Wattle flowers:</b> yellow. <b>Walnut husks or tea:</b> browns (no mordant needed).</li>
<li><b>Iron</b> (rusty nails soaked in vinegar) "saddens" colours toward greys and darker shades.</li>
<li>Protein fibres (wool, silk) take dye far better than cellulose (cotton, linen).</li>
<li>Use dedicated pots, not cooking pots. Dye outdoors or ventilated. Some mordants (chrome, copper, tin) are toxic: stick to alum and iron.</li>
</ul>` },
{ id: 'tan', icon: '🥾', t: 'Tanning leather in depth', k: 'tanning leather bark tan wattle tannin vegetable tanning brain tan smoke hides rawhide liming',
body: `<p>Basic steps are in <a href="books.html#build/leather">Leatherwork</a>. This is the full vegetable (bark) tanning method that made most leather before 1900.</p>
<ol>
<li><b>Fresh hide:</b> flesh it (scrape all fat and membrane) the day it comes off the animal. Salt heavily if you can't continue straight away.</li>
<li><b>Soak</b> in clean water until soft again (1 to 2 days, changing water).</li>
<li><b>Lime or ash</b> to loosen hair: soak in a slurry of wood ash or slaked lime and water for 3 to 10 days, stirring daily, until the hair pushes off. (Caustic: gloves and eye protection.)</li>
<li><b>Dehair and scud</b> over a beam with a blunt knife.</li>
<li><b>De-lime:</b> soak in several changes of water with a little vinegar until the hide is no longer slippery.</li>
<li><b>Tan:</b> wattle (Acacia) bark is rich in tannin: chop and soak the bark to make liquor. Start the hide in a weak, used liquor and move it to stronger liquor over weeks. Thick cattle hides take 3 to 6 months; small skins a few weeks. Cut a corner: tanned leather is brown all the way through with no pale streak.</li>
<li><b>Rinse, oil and dry slowly:</b> work in tallow or neatsfoot oil while damp; stretch and work it as it dries.</li>
</ol>
<h3>Simple shoes</h3><ul><li>Moccasins: one piece of soft leather gathered around a foot pattern with a puckered toe seam. Add a sole cut from thick leather or tyre rubber.</li>
<li>Re-sole worn boots with tyre tread and contact cement or stitching.</li></ul>
<div class="warn">Hides can carry anthrax and other diseases from sick animals: only use animals that were healthy, wash hands well, and keep tanning pits away from water supplies.</div>` },
{ id: 'soap', icon: '🧼', t: 'Making soap', k: 'soap making lye wood ash caustic soda tallow fat rendering cold process saponification',
body: `<p>Soap is fat plus lye (an alkali). It is one of the most important products for health: hand washing prevents a large share of infectious illness.</p>
<h3>Ingredients</h3>
<ul><li><b>Fat:</b> render tallow (beef or sheep) or lard (pig): chop fat, melt slowly with a little water, strain, let it set, scrape off the clean fat. Vegetable oils work too.</li>
<li><b>Lye:</b> caustic soda (sodium hydroxide) gives hard bars; wood-ash lye (potassium hydroxide, see <a href="books.html#science/lye">Lye from wood ash</a>) gives soft soap.</li></ul>
<h3>Cold-process bar soap (with caustic soda)</h3>
<ol><li>Use a lye calculator figure for your fat. Roughly: tallow needs about 14% of its weight in sodium hydroxide; use 5% less than that so no lye is left over.</li>
<li><b>Add lye to water, never water to lye</b>, in a heat-proof jug, outdoors. It gets very hot and fumes.</li>
<li>When lye solution and melted fat are both around 40 to 50°C, pour lye into fat and stir (or stick blend) until it thickens like custard ("trace").</li>
<li>Pour into a lined mould, cover, leave 1 to 2 days, cut into bars, and cure for 4 to 6 weeks before use.</li></ol>
<div class="danger">Lye causes severe burns and blindness. Gloves, goggles, long sleeves, no children or animals near. Splash on skin: rinse with lots of running water for 20 minutes. In eyes: rinse 20 minutes and get medical help. Use stainless steel, glass or heavy plastic: lye attacks aluminium.</div>
<div data-calc="soap"></div>` },
{ id: 'candles', icon: '🕯️', t: 'Candles, lamps and light', k: 'candles tallow beeswax wick oil lamp rushlight dipping moulding light',
body: `<ul>
<li><b>Beeswax candles</b> burn clean and bright. Melt wax gently in a water bath (wax catches fire if overheated).</li>
<li><b>Tallow candles</b> (rendered beef or sheep fat) are cheaper but smoky and soft; harden with a little beeswax.</li>
<li><b>Wicks:</b> braided cotton, soaked in a solution of salt and borax, dried. Too thick smokes; too thin drowns.</li>
<li><b>Dipping:</b> dip the wick repeatedly in melted wax, letting each layer cool. <b>Moulding:</b> pour into a tube (tin or salvaged mould) with the wick held in the centre.</li>
<li><b>Oil lamps</b> are simpler: a dish of vegetable oil or animal fat with a cotton wick lying in it and its tip held above the oil. A glass jar chimney steadies the flame.</li>
<li><b>Rushlights:</b> peeled rushes dipped in fat: the traditional poor-house light.</li>
<li><b>Solar lights and torches</b> are far safer and should be the first choice while batteries and panels last.</li>
</ul>
<div class="danger">Open flames cause house fires. Never leave them unattended, keep them away from curtains and bedding, use stable holders, and keep a fire blanket or water nearby.</div>` },
{ id: 'pottery', icon: '🏺', t: 'Pottery: clay, forming and firing', k: 'pottery clay pinch pot coil pot wheel pit firing kiln glaze earthenware stoneware',
body: `<h3>Finding and preparing clay</h3>
<ul><li>Clay is common in creek banks and subsoil. Test: a moist coil wrapped round a finger without cracking.</li>
<li>Slake it in water, sieve out stones and roots, let it settle, pour off water and dry to a workable plastic state. Wedge (knead) it to remove air: air pockets explode in firing.</li>
<li>Add 10 to 20% sand or grog (crushed fired pottery) to reduce cracking.</li></ul>
<h3>Forming</h3>
<ul><li><b>Pinch pots</b> for small cups and bowls; <b>coil pots</b> (stacked ropes of clay, smoothed) for large jars; <b>slab</b> building for tiles and boxes; a <b>kick wheel</b> (heavy flywheel turned by foot) for fast, even pots.</li></ul>
<h3>Drying and firing</h3>
<ol><li>Dry slowly in shade for 1 to 3 weeks until bone dry.</li>
<li><b>Pit firing:</b> pots buried in sawdust and wood in a pit, a fire built over the top and left to burn down slowly. Reaches about 600 to 900°C: porous earthenware, fine for storage and planting.</li>
<li><b>Kiln firing:</b> a brick updraft kiln fired with wood reaches 1,000°C or more, giving stronger, less porous ware. See <a href="books.html#rebuild/bricks">Fired bricks and kilns</a>.</li></ol>
<div class="danger"><b>Never use lead glazes</b> on anything for food or drink: lead leaches out and poisons. Unglazed earthenware is safe for water cooling (it sweats and stays cool), grain and seed storage.</div>` },
{ id: 'glass', icon: '🔍', t: 'Glass: reuse, cut and remelt', k: 'glass bottle cutting remelt slumping glassmaking sand soda lime furnace jars windows',
body: `<p>Making new glass from sand needs about 1,400°C and soda ash: hard without industry. Reusing and remelting old glass is much easier.</p>
<ul>
<li><b>Salvage all glass</b>: jars (with lids) for storage and preserving, bottles, windows, mirrors and lenses. Store packed in straw or cloth.</li>
<li><b>Cutting bottles</b> into drinking glasses or jars: score a clean line all round with a glass cutter, then alternately pour hot and cold water over the line until it separates. Sand the edge smooth with wet sandpaper on a flat stone.</li>
<li><b>Cutting sheet glass:</b> one firm score with a glass cutter along a straightedge, then snap over a table edge. Wear gloves and eye protection.</li>
<li><b>Remelting:</b> broken bottle glass of one colour, heated in a clay crucible in a charcoal furnace with a strong air blast, softens around 700 to 800°C and melts above 1,000°C. Enough for beads, small cast items and slumping (sagging glass over a mould).</li>
<li><b>Cold frames and windows:</b> salvaged window panes set in timber frames with putty (linseed oil and chalk) or lime.</li>
<li><b>Annealing:</b> hot glass must cool slowly (buried in hot ash or sand) or it cracks later.</li>
</ul>
<div class="warn">Glass splinters and furnace heat are the main risks: eye protection, leather gloves, and sweep up broken glass with a brush, never hands.</div>` },
{ id: 'basketry', icon: '🧺', t: 'Baskets, mats and containers', k: 'basket weaving basketry mats lomandra willow cane containers plastic',
body: `<ul>
<li><b>Materials:</b> willow and cane (if grown), lomandra and other long-leaf grasses, palm fronds, vines, split bamboo, and salvaged plastic strapping and baling twine.</li>
<li><b>Coiled baskets:</b> a bundle of grass wrapped and stitched in a spiral: strong, tight, and needs only a needle or awl.</li>
<li><b>Woven baskets:</b> stiff spokes (stakes) radiating from a base, with flexible weavers passed in and out. Soak dry material to make it pliable.</li>
<li><b>Mats</b> for floors, drying racks and shade are woven flat the same way.</li>
<li>Line baskets with clay or beeswax-soaked cloth for dry goods; for liquids use pottery or salvaged containers.</li>
<li>Respect Country: ask Traditional Owners before harvesting plants on their land, and harvest sustainably.</li>
</ul>` }
  ]
});
