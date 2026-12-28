/* gear_food.js (SK app 2): real-brand guide chapters for preserving and water treatment gear (owner 17 Nov).
   Sources: Presto pressure canner instructions form 72-719J (models 01755, 01781); USDA Complete Guide to Home Canning
   (public domain); Sawyer filter instructions. Laid out by guidekit.js. */
(function () {
  var G = window.Guide, A = (window.GEAR = window.GEAR || []);
A.push(G.ch({ id: 'pressure_canner', icon: '🫙', t: 'Pressure canners: Presto and All American, step by step',
  k: 'pressure canner presto 01781 01755 23 quart 16 quart all american 921 915 930 canning bottling low acid vegetables meat soup stock botulism vent gauge sealing ring overpressure plug fowlers vacola water bath mason jar ball kerr',
  brands: 'Presto 23-quart (models starting 0178, e.g. 01781) and 16-quart (0175) pressure canners; All American 915, 921 and 930 (metal-to-metal seal, no gasket); Ball, Kerr and Fowlers Vacola jars. Fowlers Vacola units are water-bath (not pressure) preservers.',
  q: 'Low-acid food (vegetables, meat, fish, soups, stock) must be PRESSURE canned: a water bath or Fowlers Vacola is not hot enough to kill botulism spores. Presto: 3 quarts (about 2.8 L) of water in the canner, vent steam for 10 minutes, then put the regulator on; start timing only when it reaches 11 lb (sea level, dial gauge) for vegetables and meat; let it cool down by itself before opening. Use tested times from the USDA Complete Guide to Home Canning.',
  why: '<p>Bottling food lets you keep a harvest, a slaughtered animal\'s meat or a big batch of soup for a year or more without a fridge. Done right it is completely safe. Done wrong, low-acid food can grow <b>Clostridium botulinum</b>, whose toxin has no smell or taste and can kill. The only safe way to bottle low-acid foods at home is a <b>pressure canner</b> used with tested times.</p><p>High-acid foods (most fruit, jams, pickles, tomatoes with added acid) can be done in a water bath, such as the classic Australian Fowlers Vacola unit.</p>',
  how: '<p>Water boils at 100 °C at sea level and no hotter in an open pot. Botulism spores survive that. A pressure canner traps the steam: at about 10 to 11 lb per square inch (psi) above air pressure, the inside reaches about 116 °C, which kills the spores in a tested time.</p><p><b>Venting</b> (letting steam pour out for 10 minutes before closing the vent) drives the air out. Air left inside makes the temperature lower than the gauge says. A <b>dial gauge</b> shows the pressure and must be checked for accuracy each season; a <b>weighted regulator</b> rocks or jiggles at a fixed pressure. At higher altitude air pressure is lower, so you add pressure to get the same temperature.</p>',
  need: { tools: ['Pressure canner with its rack, regulator and (Presto) dial gauge', 'Canning jars made for canning (Ball, Kerr, Fowlers) with new lids or seals', 'Jar lifter, funnel, bubble remover (a clean chopstick works), clean cloths', 'Timer', 'A burner that can hold heat steady (Presto warns: not on outdoor LP gas burners or gas ranges over 12,000 BTU)'],
    parts: ['Spare sealing ring and overpressure plug for your Presto model (order by the model number stamped on the body)', 'New lids each time (lids with sealing compound are single-use; bands are reusable)', 'White vinegar (Presto adds 2 tablespoons to the canner water to stop hard-water stains)', 'Canning or pickling salt (not iodised table salt)'] },
  safety: ['Never use a pressure canner recipe or time that is not from a tested source (USDA, the canner maker, or a state extension service). Guessing times is how people get botulism.', 'Never force a canner open. Let the pressure come down by itself.', 'Steam burns: lift the lid away from you.', 'Bulging lids, leaking jars, spurting liquid, mould or a bad smell when opened: throw the food out without tasting, in a way animals can\'t eat it.'],
  steps: [
    ['Check the canner before every season', 'Look at the sealing ring (Presto) for cracks or hardness, the overpressure plug, the air vent/cover lock, and hold the vent pipe up to the light to make sure it is clear. Have the dial gauge tested for accuracy (Presto says before each canning season; replace it if it reads more than 2 lb out).', 'A blocked vent or bad gauge means the wrong temperature, which means unsafe food.'],
    ['Prepare jars and food', 'Wash jars in hot soapy water and keep them hot. Prepare the food exactly as the tested recipe says (raw pack or hot pack), and leave the stated headspace (usually 2.5 cm / 1 inch for vegetables and meat). Remove air bubbles, wipe the rims clean, fit lids and bands finger-tight.', 'Food on the rim stops the lid sealing; the headspace leaves room for expansion.'],
    ['Water in the canner', 'Put the rack in. Presto 16 and 23 qt: 3 quarts (about 2.8 L) of water plus 2 tablespoons of vinegar, whatever the number of jars. All American: about 7.5 cm (3 inches) of water or as its manual says. Set the jars on the rack.', 'Too little water can boil dry; too much is not needed because the steam does the work.'],
    ['Close and vent', 'Close the lid fully (Presto: handles line up). Heat on high until steam pours steadily from the vent pipe, then let it vent for 10 full minutes.', 'Venting pushes all the air out so the steam reaches full temperature.'],
    ['Bring up to pressure and start timing', 'Put the regulator on the vent pipe. Watch the gauge. When it reaches the right pressure (Presto dial gauge at sea level to 2,000 ft: 11 lb for vegetables, meat, poultry, fish, soups and stock), start the timer. Above 2,000 ft add pressure: 12 lb (2,001 to 4,000 ft), 13 lb (to 6,000 ft), 14 lb (to 8,000 ft).', 'Timing before full pressure means the food is under-processed.'],
    ['Hold the pressure for the whole time', 'Turn the heat down until the pressure stays steady. If it drops below the target at any time, bring it back up and START THE TIME AGAIN from zero.', 'The safety comes from the full time at full temperature.'],
    ['Let it cool by itself', 'At the end, turn off the heat and move the canner off the burner if you can. Do not cool it with water. Presto: wait until the air vent/cover lock drops and no steam comes out when you nudge the regulator. Remove the regulator, wait 10 minutes, then open the lid tilting it away from you.', 'Rushing the cool-down makes jars boil over and lose liquid, and can break seals.'],
    ['Cool, check and store', 'Lift jars out upright and leave them 12 to 24 hours undisturbed. Check each lid: it should be pulled down in the middle and not flex when pressed. Remove the bands, wipe, label with the date, and store somewhere cool and dark. Use within a year. Any jar that did not seal: fridge and eat soon, or reprocess within 24 hours.', 'Bands left on can hide a failed seal.']
  ],
  check: ['Every lid is sucked down and does not pop when pressed.', 'Food is still covered with liquid.', 'No leaks or seepage under the lid.', 'Written record: date, food, pressure, time.'],
  mistakes: ['Using a water bath or Fowlers Vacola for beans, corn, meat or soup.', 'Starting the timer before the canner reaches pressure, or not restarting when pressure drops.', 'Skipping the 10-minute vent.', 'Using an untested gauge.', 'Adding flour, rice, pasta, milk or cream to soups before canning (Presto and USDA say no): they slow heat getting to the centre.', 'Re-using single-use lids.'],
  faults: [
    ['Won\'t come up to pressure', 'Vent pipe not covered, sealing ring dry or worn, lid not closed fully, air vent stuck', 'Check the regulator is seated, replace or wash the sealing ring, close the lid fully.'],
    ['Steam leaking around the lid', 'Worn or dry sealing ring, or the lid not aligned', 'Replace the sealing ring (Presto: at least every 3 years); All American: a thin film of petroleum jelly on the metal seal.'],
    ['Overpressure plug popped', 'Vent pipe blocked, heat too high', 'Turn off heat, let it cool. Clear the vent pipe. Fit a new overpressure plug before using it again.'],
    ['Jars lost liquid', 'Pressure went up and down, or the canner was cooled too fast', 'Hold steady heat; let it cool naturally. Food still sealed is safe if the time and pressure were right.'],
    ['Jars didn\'t seal', 'Food on the rim, nicked rim, old lid, or wrong headspace', 'Fridge or reprocess within 24 hours with a new lid.']
  ],
  models: [
    ['Presto 23-quart (01781 and 0178x)', 'Dial gauge plus regulator. Holds 7 quart jars, or 20 regular pint jars double-decked. Sealing ring and overpressure plug to replace every 3 years. Instructions form 72-719J.'],
    ['Presto 16-quart (01755)', '7 quart or 10 regular pint jars. Same parts and method.'],
    ['All American 915, 921, 930', 'Cast aluminium, metal-to-metal seal (no gasket to wear out), wing nuts. Both a gauge and a weighted regulator. Heavier and dearer, lasts generations.'],
    ['Fowlers Vacola', 'Australian water-bath preserver (thermostat unit or stovetop). Only for high-acid food: fruit, tomatoes with added acid, jams, pickles. Not for vegetables or meat.']
  ],
  spares: [
    ['Sealing ring (Presto)', 'Presto sealing ring for your model, ordered by the 7-digit model number on the canner body', 'No safe homemade substitute. Keep a spare.'],
    ['Overpressure plug (Presto)', 'Presto plug for your model', 'No substitute: it is a safety device.'],
    ['Dial gauge', 'Presto gauge for your model', 'A weighted regulator (if your canner takes one) needs no testing.'],
    ['Lids', 'Ball, Kerr or Fowlers lids and seals', 'Any lids made for that jar size; never old one-use lids.'],
    ['Jar rack', 'Canner\'s rack', 'Any metal rack that keeps jars off the bottom; a folded tea towel in an emergency.']
  ],
  manuals: [
    { n: 'USDA Complete Guide to Home Canning (tested times for every food)', code: 'US government, public domain', lic: 'bundled', href: 'xapp:5/manual.html#f=usda_home_canning.pdf&t=USDA Complete Guide to Home Canning' },
    { n: 'Presto Pressure Canner and Cooker instructions (01755, 01781)', code: 'Form 72-719J', lic: 'lookup', where: 'gopresto.com, Product support, Instructions (free PDF).' },
    { n: 'All American pressure canner manual', lic: 'lookup', where: 'allamericancanner.com, Support, Manuals.' },
    { n: 'Fowlers Vacola preserving guide', lic: 'lookup', where: 'Fowlers Vacola (fowlersvacola.com.au) and the book that came with the unit.' }
  ],
  note: 'Times and pressures from the Presto instructions (form 72-719J) and the USDA Complete Guide to Home Canning. Altitudes are in feet as in those sources (1,000 ft = about 305 m).'
}));
A.push(G.ch({ id: 'water_filters_brands', icon: '💧', t: 'Water filters: Sawyer, Katadyn, LifeStraw and ceramic candles',
  k: 'water filter sawyer squeeze mini sp129 katadyn befree hiker pro lifestraw ceramic candle doulton british berkefeld ultracarb hollow fibre 0.1 micron backflush virus chlorine boil gravity filter',
  brands: 'Sawyer Squeeze and Mini (hollow-fibre, 0.1 micron), Katadyn BeFree and Hiker Pro, LifeStraw Personal and Go, and gravity filters with ceramic candles (Doulton and British Berkefeld Ultracarb, and similar).',
  q: 'Hollow-fibre filters (Sawyer, BeFree, LifeStraw) and ceramic candles remove bacteria, protozoa (Giardia, Crypto) and dirt. They do NOT reliably remove viruses, chemicals, fuel or salt. For water that may carry sewage, filter AND disinfect (boil, or chlorine). Backflush hollow-fibre filters often, scrub ceramic candles, and never let a used hollow-fibre filter freeze.',
  why: '<p>Dirty water is the biggest killer after any disaster. A small filter weighing less than 100 g can make thousands of litres of water safe from the germs that cause most diarrhoea. Knowing what your filter can and cannot do is the difference between safe water and a false sense of safety.</p>',
  how: '<p><b>Hollow-fibre filters</b> are bundles of tiny tubes with walls full of pores about 0.1 micron across. Water is pushed through the walls; bacteria (about 1 micron and up) and protozoa (bigger) can\'t pass. Viruses are much smaller (0.02 to 0.3 micron), so filters this size are not relied on for viruses. <b>Ceramic candles</b> work the same way with fine clay; many (such as Doulton Ultracarb) also have carbon inside to reduce chlorine taste and some chemicals.</p><p>Dirt builds up on the dirty side and slows the flow. <b>Backflushing</b> (pushing clean water backwards) or <b>scrubbing</b> (ceramic) clears it.</p><p>If a wet hollow-fibre filter freezes, ice can crack the fibres and let germs through with no sign that anything is wrong.</p>',
  need: { tools: ['Your filter and its dirty-water bag or bottle', 'Backflush syringe or coupling (Sawyer), or a scrub pad (ceramic)', 'A clean container marked "clean" and one marked "dirty"', 'Cloth or coffee filter for pre-filtering muddy water'], parts: ['Spare filter or ceramic candle', 'Spare dirty-water bags and O-rings', 'Chlorine for disinfection (unscented household bleach or tablets made for drinking water): see the water treatment chapter for doses'] },
  safety: ['Never let dirty water touch the clean side or the clean container.', 'Filters do not remove chemicals, fuel, pesticides, heavy metals from mines, or salt. Don\'t drink floodwater from near industry, farms that spray, or mines, even filtered.', 'After a flood or near sewage, filter then disinfect.'],
  steps: [
    ['Choose the best water you can', 'Take water from flowing, clear sources upstream of animals and people. Let muddy water settle in a bucket for a few hours and pour off the top, or strain it through cloth.', 'Clear water clogs the filter far less and leaves fewer germs to deal with.'],
    ['Filter', 'Sawyer / BeFree / LifeStraw: fill the dirty bag, screw on the filter and squeeze gently into the clean container (or drink straight through). Gravity filters: fill the top chamber and let it drip through the candles.', 'Squeezing too hard can damage the fibres and the bag seams.'],
    ['Disinfect if needed', 'If the water may carry sewage (floods, near towns, after storms), add chlorine to the filtered water at the dose in the water treatment chapter and wait 30 minutes at 25 °C, 1 hour at 15 °C, or 2 hours at 5 °C, or bring it to a rolling boil.', 'Covers viruses that filters may let through.'],
    ['Backflush hollow-fibre filters', 'Sawyer: fill the syringe (or a clean 28 mm bottle with the coupling) with clean filtered water, attach it to the clean (drinking) end and force water backwards through the filter several times until it flows freely. Katadyn BeFree: swish or shake it in clean water. Do this whenever flow slows.', 'Restores flow and extends the filter\'s life.'],
    ['Scrub ceramic candles', 'When flow slows, take the candle out, hold it under clean water and scrub the outside gently with a soft pad until the surface looks clean. Measure its diameter with a gauge or the template that came with it: replace it when worn to the minimum size.', 'The dirt cake sits on the surface. Each scrub removes a little ceramic.'],
    ['Store it right', 'In cold weather keep a used hollow-fibre filter in an inside pocket or sleeping bag. For storage, let it dry or store as the maker says.', 'A frozen used filter may be cracked and unsafe without looking any different.']
  ],
  check: ['Flow is steady and the water is clear.', 'No dirty water dripped onto the clean side.', 'You know how many litres the filter has done.'],
  mistakes: ['Thinking a filter makes floodwater or chemical water safe.', 'Letting a used hollow-fibre filter freeze.', 'Backflushing with dirty water.', 'Mixing up clean and dirty containers.', 'Squeezing the dirty bag hard enough to burst it.'],
  faults: [
    ['Flow very slow', 'Clogged with sediment', 'Backflush (hollow fibre) or scrub (ceramic). Pre-filter muddy water next time.'],
    ['Water tastes bad', 'Organic taste or chlorine', 'A carbon stage (e.g. Ultracarb candle) improves taste. Bad taste after filtering can also mean chemicals: find better water.'],
    ['Filter may have frozen', 'Fibres possibly cracked', 'Treat it as failed: disinfect all water from it or replace it.'],
    ['Leak at the threads', 'O-ring missing or worn', 'Replace the O-ring.']
  ],
  models: [
    ['Sawyer Squeeze / Mini / Micro', '0.1 micron hollow fibre. Squeeze pouches or inline with a hydration bladder. Can be backflushed for a long life.'],
    ['Katadyn BeFree', '0.1 micron hollow fibre in a soft flask; clean by shaking. Fast flow, lighter duty.'],
    ['Katadyn Hiker Pro', 'Pump filter with a replaceable cartridge; good for shallow or awkward sources.'],
    ['LifeStraw Personal / Go', 'Drink-through straw or bottle. Simple, cannot fill containers easily (Personal).'],
    ['Ceramic candle gravity filters', 'Doulton / British Berkefeld candles in a two-bucket or stainless unit. Ideal for a household. Candles can be scrubbed many times.']
  ],
  spares: [
    ['Hollow-fibre filter', 'Same brand replacement', 'Any certified 0.1 micron hollow-fibre filter.'],
    ['Ceramic candle', 'Doulton or British Berkefeld candle of the same thread', 'Other ceramic candles with the same thread size (most use a standard 1/2 inch stem).'],
    ['Dirty-water bag', 'Sawyer pouches', 'Most standard 28 mm-thread soft drink bottles fit Sawyer filters.'],
    ['Disinfection', 'Tablets made for drinking water', 'Unscented household bleach at the dose in the water treatment chapter; or boiling.']
  ],
  manuals: [
    { n: 'Sawyer filter instructions', lic: 'lookup', where: 'sawyer.com, Support, Instructions (free PDF).' },
    { n: 'Katadyn product manuals', lic: 'lookup', where: 'katadyn.com, Service, Manuals.' },
    { n: 'Doulton / British Berkefeld candle instructions', lic: 'lookup', where: 'doulton.ca and britishberkefeld.com product pages.' }
  ],
  note: 'Filter limits follow the makers\' own instructions and public health guidance: filters are not relied on to remove viruses or chemicals.'
}));
  Book.add({ id: 'gear', title: 'Real gear guides: brands, parts and manuals', icon: '🔧', sub: 'Named makes and models, step by step', wide: true,
    tile: 'Presto and All American canners, Fowlers Vacola, Sawyer, Katadyn, LifeStraw and ceramic water filters: how they work, step by step, spare parts and the real manual',
    intro: 'The gear people really own, explained like a good handbook: what it is, how it works, what you need, every step with the reason for it, how to check your work, common mistakes, a fault table, model differences, spare parts and swaps, and where to get the maker\'s own manual.',
    chapters: A.slice() });
})();
