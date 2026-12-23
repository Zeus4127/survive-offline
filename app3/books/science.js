Book.add({ id: 'science', ski: 'bolt', title: 'Science from scratch: chemistry, paper, print, electricity', icon: '🧪', sub: 'Book 8', tile: 'Lye, fermentation, filters, paper and ink, printing, generators, batteries, crystal radio', wide: true,
  intro: 'Practical chemistry and physics that a community can do with salvage and simple tools: making lye, fermenting, filtering, making paper and ink, printing and binding books, generating electricity from scrap, and listening to the world with a radio that needs no power. Everything here is chosen to be useful and safe. Nothing explosive is covered, ever.',
  chapters: [
{ id: 'safety', icon: '🥽', t: 'Workshop chemistry safety', k: 'chemistry safety ppe ventilation labels storage caustic acid burns',
body: `<ul>
<li><b>Eyes first:</b> goggles for anything caustic, hot or splashing. Most permanent injuries from home chemistry are to the eyes.</li>
<li><b>Ventilation:</b> work outdoors or with a through-draught. Never heat chemicals in a closed room.</li>
<li><b>Labels:</b> every container clearly labelled with what it is and the date. Never store chemicals in food or drink bottles.</li>
<li><b>Water to hand:</b> a bucket or hose for splashes; 20 minutes of rinsing for skin or eye contact.</li>
<li><b>Never mix</b> cleaning chemicals (bleach with acids or ammonia gives toxic gas).</li>
<li><b>Children and animals</b> kept away from all of it.</li>
</ul>
<div class="danger">This app never covers explosives, propellants, poisons or anything designed to harm people. Making explosives is illegal and kills hobbyists every year.</div>` },
{ id: 'lye', icon: '🪣', t: 'Lye from wood ash', k: 'lye wood ash potash leaching potassium hydroxide alkali soap',
body: `<p>Wood-ash lye (mostly potassium hydroxide and potassium carbonate) is the traditional alkali for soft soap, cleaning, tanning and food processing.</p>
<ol><li>Collect white ash from hardwood fires (burnt clean, no rubbish, treated timber or paint).</li>
<li>Set up a leaching barrel: a container with a small hole in the bottom, a layer of pebbles, then straw, then the ash packed on top.</li>
<li>Pour soft water (rain water) slowly through; collect the brown liquid that drips out. Run it through again to strengthen it.</li>
<li><b>Test strength:</b> traditionally a fresh egg or a small potato should float with a coin-sized patch showing. Too weak: boil it down to concentrate.</li></ol>
<img class="fig" src="img/fig_lye.svg" alt="Wood ash lye leaching barrel">
<div class="danger">Lye burns skin and eyes and gets stronger as it is concentrated. Goggles, gloves, outdoors. Store labelled, out of reach. Don't use aluminium containers.</div>
<p>Uses: <a href="books.html#craft/soap">Soap</a>, <a href="books.html#craft/tan">dehairing hides</a>, cleaning greasy tools.</p>` },
{ id: 'ferment', icon: '🍶', t: 'Fermentation, vinegar and alcohol (and the law)', k: 'fermentation yeast alcohol ethanol vinegar distilling still licence excise methanol fuel',
body: `<ul>
<li><b>Fermentation:</b> yeast turns sugar into alcohol and carbon dioxide. Fruit juice, honey water or grain mash ferment within days in a clean container with an airlock.</li>
<li><b>Vinegar:</b> leave a low-alcohol brew open to air (covered with cloth) with a little live vinegar: bacteria turn the alcohol into acetic acid over weeks. Vinegar cleans, pickles and preserves (food use: <a href="xapp:2/books.html">Food, Water &amp; Health</a>).</li>
<li><b>Distilling</b> separates alcohol from water by heating. <b>In Australia, distilling spirits without an excise licence from the ATO is illegal</b>, including for fuel or disinfectant. Stills larger than 5 litres also need permission.</li>
<li>Poorly made distilled alcohol can contain methanol, which causes blindness and death.</li>
<li><b>For disinfection</b>, soap and water, boiling and household bleach are safer and legal (see <a href="xapp:2/books.html#water">app 2</a>). Alcohol disinfects only above about 60 to 70%.</li>
</ul>` },
{ id: 'charcoalfilter', icon: '⬛', t: 'Charcoal and sand water filters (in app 2)', k: 'charcoal filter sand filter water filter biosand',
body: `<p>Water filters, including charcoal and sand filters, are covered in <b>Food, Water &amp; Health</b> (app 2), so there is one correct, up-to-date version.</p>
<p><a class="btn" href="xapp:2/books.html#water/sandfilter">Open sand and charcoal filters in app 2</a></p>
<p>Making the charcoal itself is here: <a href="books.html#rebuild/charcoal">Making charcoal</a>.</p>` },
{ id: 'paper', icon: '📄', t: 'Making paper', k: 'paper making pulp mould deckle couching pressing sizing recycled paper plant fibre',
body: `<h3>Recycled paper (easiest)</h3>
<ol><li>Tear waste paper into small pieces, soak overnight, then beat to a smooth pulp (mortar and pestle, a stick in a bucket, or a hand-cranked mixer).</li>
<li>Stir the pulp into a tub of water.</li>
<li><b>Mould and deckle:</b> a frame with fine mesh (fly screen) and an open frame on top. Dip it in, lift it level, shake gently side to side so fibres interlock.</li>
<li><b>Couch:</b> flip the wet sheet onto a damp cloth or felt. Stack sheets between cloths.</li>
<li><b>Press</b> the stack (boards and weights, or a screw press), then hang or lay sheets to dry.</li>
<li><b>Size</b> for writing: brush with thin starch paste or gelatin so ink doesn't bleed.</li></ol>
<img class="fig" src="img/fig_paper.svg" alt="Paper mould and deckle">
<h3>Paper from plants</h3>
<p>Fibrous plants (flax, hemp, banana stems, lomandra, mulberry bark) are cut up, boiled for hours in wood-ash lye to soften, rinsed and beaten for a long time into pulp. More work, but no waste paper needed.</p>` },
{ id: 'ink', icon: '🖋️', t: 'Ink, pens and pencils', k: 'ink lamp black soot iron gall tannin gum arabic wattle gum quill pen reed pen pencil graphite',
body: `<ul>
<li><b>Carbon (soot) ink:</b> collect lamp black from an oil lamp flame onto a cold plate or tin. Grind it with a binder (wattle gum or other acacia gum dissolved in water) and a little water. Very permanent.</li>
<li><b>Iron-tannin ink:</b> soak crushed wattle bark (or tea, or oak galls) for tannin; separately soak rusty iron in vinegar for a week. Mix the two liquids: it turns dark and darkens further on paper. Add gum to thicken. (It is acidic and slowly eats paper over decades: carbon ink is better for records.)</li>
<li><b>Quill pens:</b> large wing feathers (goose, swan, turkey, cockatoo), hardened in hot sand, cut to a slanted nib with a slit up the middle. <b>Reed and bamboo pens</b> are cut the same way.</li>
<li><b>Pencils:</b> salvage them; graphite lasts. A stick of charcoal also draws.</li>
<li><b>Slates and chalk boards</b> save paper for teaching.</li>
</ul>` },
{ id: 'print', icon: '🖨️', t: 'Printing, copying and binding books', k: 'printing press block printing movable type stencil screen print book binding copying records',
body: `<p>When the internet and printers are gone, the community's knowledge lives on paper. Copy and protect it.</p>
<ul>
<li><b>Hand copying:</b> the oldest method. Assign scribes, check copies against the original, keep the master safe and dry.</li>
<li><b>Stencils:</b> cut letters or diagrams into thin card or plastic; dab ink through. Good for signs, forms and repeated notices.</li>
<li><b>Relief block printing:</b> carve a page or picture in reverse into a smooth wooden block (or lino), ink it with a roller or dabber, press paper onto it. Simple diagrams and notices for every household.</li>
<li><b>Movable type:</b> individual letters carved in hardwood or cast in metal (lead-free alloys preferred), set in a frame in reverse, inked and pressed. Very slow to set up, very fast to print many copies.</li>
<li><b>Press:</b> a screw press (like a cheese or cider press) or a heavy lever press gives even pressure. Printing ink is soot ground into boiled linseed oil.</li>
<li><b>Binding:</b> fold sheets into groups (signatures), sew them through the fold onto cords or tapes, glue the spine, add board covers wrapped in cloth or leather.</li>
<li><b>Protect records:</b> dry, off the floor, away from rodents and insects, duplicate copies in different places.</li>
</ul>` },
{ id: 'generator', icon: '🔄', t: 'Electricity from scrap: generators and dynamos', k: 'generator dynamo alternator permanent magnet motor pedal power washing machine motor smart drive bike hub wind water',
body: `<p>Any permanent-magnet motor turned by force becomes a generator. Salvage them.</p>
<ul>
<li><b>Washing machine "direct drive" motors</b> (for example Fisher &amp; Paykel Smart Drive, common in Australia) are popular for home-built micro-hydro and wind generators: many poles, good output at low speed. Rewire per published hobby guides.</li>
<li><b>Treadmill and scooter motors</b> (DC permanent magnet) generate DC directly when spun fast.</li>
<li><b>Car alternators</b> need high speed (around 2,000 rpm or more) and a battery to excite the field; they suit water wheels with belt step-up or engines.</li>
<li><b>Bicycle hub dynamos</b> give about 3 W: enough for a light or to trickle-charge a phone through a USB regulator.</li>
<li><b>Pedal power:</b> a fit person can produce about 50 to 100 W steadily. A bike on a stand driving a generator charges a battery bank for lights and radio.</li>
<li><b>Always charge through a proper controller</b> or regulator and a blocking diode, with a fuse, into a battery. Never connect a generator straight to electronics.</li>
<li>Drive sources: <a href="books.html#rebuild/waterwheel">Water wheels</a>, <a href="books.html#power/windhydro">wind</a>, pedals, animals.</li>
</ul>
<div class="warn">Spinning machinery catches clothes and fingers: guard belts and shafts. Keep home-built systems at extra-low voltage (12 V or 24 V DC).</div>` },
{ id: 'cells', icon: '🔋', t: 'Batteries: keep them alive, and simple cells', k: 'battery care lead acid desulfate equalise distilled water nickel iron edison voltaic pile copper zinc cell',
body: `<h3>Making the batteries you have last</h3>
<ul><li><b>Lead-acid:</b> never leave flat; top up with distilled or clean rain water; an occasional controlled overcharge ("equalising", flooded types only) reduces sulphation. Kept well, they last 5 to 10 years.</li>
<li><b>Lithium (LiFePO4):</b> thousands of cycles if kept between about 20% and 90% and not charged below 0°C.</li>
<li><b>Nickel-iron (Edison) cells</b>, if you can find them, last for decades and tolerate abuse: highly valuable after a collapse.</li>
<li>Store spare batteries charged, cool and dry.</li></ul>
<h3>Simple cells you can make</h3>
<ul><li>A copper strip and a zinc strip (from galvanised metal or old dry cells) in salt water or vinegar give about 0.8 to 1 V at tiny current.</li>
<li>Stack many in series (a voltaic pile: copper, cloth soaked in brine, zinc, repeated) for higher voltage.</li>
<li>Enough for a crystal radio earpiece, an LED indicator or teaching; <b>not</b> a practical power source. For real power use generators and solar.</li></ul>` },
{ id: 'magnet', icon: '🧲', t: 'Electromagnets, motors and simple circuits', k: 'electromagnet coil nail motor circuit switch fuse lamp series parallel',
body: `<ul>
<li><b>Electromagnet:</b> insulated wire wound many turns around an iron bolt; connect to a battery and the bolt becomes a magnet. Basis of relays, bells, door latches and lifting magnets.</li>
<li><b>Simple motor:</b> a coil free to spin between magnets, with a commutator (switching contact) reversing current each half turn.</li>
<li><b>Circuits:</b> power flows from + through the load and back to −. A switch breaks the loop; a fuse protects the wire.</li>
<li><b>Series</b> (one after another): voltage shared, one failure stops all. <b>Parallel</b> (side by side): each gets full voltage.</li>
<li>Salvage wire, switches, LEDs, fuses, connectors and multimeters: they are hard to make.</li>
</ul>
<p>Battery banks and 12 V wiring: <a href="books.html#power/twelve">12 V systems</a>.</p>
<h3>Useful builds</h3><ul><li><b>Buzzer or alarm:</b> an electromagnet that pulls a spring contact open, breaking its own circuit, then springs back: the basis of door bells and tripwire alarms (with a battery and a switch).</li>
<li><b>Relay:</b> a small current through an electromagnet switches a bigger circuit: lets a low-power float switch control a pump through a proper relay.</li>
<li><b>Compass:</b> stroke a needle in one direction with a magnet, float it on a leaf in still water: it points north and south.</li>
<li><b>Recover magnets:</b> old speakers, hard drives (very strong), microwave oven magnetrons (ceramic magnets; leave the rest of the microwave alone: capacitors hold lethal charge), motors.</li></ul>` },
{ id: 'crystal', icon: '📻', t: 'Crystal radio: listen with no power', k: 'crystal radio foxhole radio am broadcast diode earphone antenna earth coil no battery',
body: `<p>A crystal set receives AM broadcast radio using only the energy of the radio wave itself: no battery, ever. Vital for hearing news and warnings.</p>
<ol><li><b>Antenna:</b> as long and high as possible: 20 to 30 m of wire strung between trees, insulated from them.</li>
<li><b>Earth:</b> a wire to a metal stake driven into damp ground or a metal water pipe.</li>
<li><b>Coil:</b> about 100 turns of insulated wire wound neatly on a cardboard or PVC tube 5 to 8 cm across, with taps (bare spots) every 10 turns to tune by touching a wire to different taps.</li>
<li><b>Detector:</b> a salvaged germanium diode (from old radios) works best. With no diode, a "foxhole" detector (a pencil lead or safety pin lightly touching a blued or rusty razor blade) works weakly.</li>
<li><b>Earphone:</b> a high-impedance crystal (piezo) earphone. Normal headphones are too insensitive.</li>
<li>Connect: antenna to the top of the coil, earth to the bottom; detector and earphone in series across the coil. Slide the tap to tune stations.</li></ol>
<img class="fig" src="img/fig_crystal.svg" alt="Crystal radio circuit">
<p>It picks up strong AM stations, especially at night when signals travel further. Use a <a href="books.html#power/procedure">notebook</a> to log stations and times.</p>
<div class="law">Listening is legal for anyone. Transmitting needs a licence (see <a href="books.html#power/ham">Ham radio</a>), except a genuine distress call.</div>` },
{ id: 'measure', icon: '📏', t: 'Measuring without modern instruments', k: 'measure length weight volume temperature time sundial balance scales standard units',
body: `<ul>
<li><b>Length:</b> keep one good steel tape and ruler as the community standard; mark copies on timber from it. A knotted cord with knots every metre makes a site measure (and a 3-4-5 triangle for square corners).</li>
<li><b>Weight:</b> a balance beam (a straight bar pivoted at its centre with pans at each end) compared against known weights: 1 litre of water weighs 1 kg.</li>
<li><b>Volume:</b> calibrate buckets and jars by filling with a known measure and marking.</li>
<li><b>Temperature:</b> water boils at about 100°C at sea level (lower in the mountains) and ice melts at 0°C. A salvaged thermometer is precious; furnace heat is judged by colour (see <a href="books.html#build/smith">Blacksmithing</a>).</li>
<li><b>Time:</b> a vertical stick shows local noon when its shadow is shortest (pointing south in Australia). Sundials, sand timers and water clocks for intervals.</li>
<li><b>Level:</b> a water level (clear hose) or a plumb bob on a string.</li>
</ul>` }
  ]
});
