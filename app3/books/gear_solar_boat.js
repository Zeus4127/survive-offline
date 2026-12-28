/* gear_solar_boat.js: real-brand guides for 12 V solar and small outboards (owner 17 Nov).
   Specs from: Victron SmartSolar MPPT 100/30 and 100/50 manual (battery presets table); REDARC BCDC1225D product manual;
   Yamaha and Mercury owner's manuals. Laid out by guidekit.js. */
(function () {
  var G = window.Guide, A = (window.GEAR = window.GEAR || []);
A.push(G.ch({ id: 'victron_redarc_12v', icon: '☀️', t: 'Victron, REDARC and Enerdrive: a 12 V solar and lithium system',
  k: 'victron smartsolar mppt 100/30 100/50 bluesolar redarc bcdc1225d bcdc1240d dc-dc charger enerdrive projecta lifepo4 lithium battery 12v solar regulator settings absorption float fuse cable size caravan ute canopy off grid',
  brands: 'Victron SmartSolar and BlueSolar MPPT 75/15 to 150/70 regulators, Victron SmartShunt and BMV battery monitors, REDARC BCDC1225D and BCDC1240D DC-DC chargers (the standard in Australian utes and caravans), Enerdrive and Projecta equivalents, and LiFePO4 (lithium iron phosphate) batteries from makers like Victron, Enerdrive, Itech and REDARC.',
  q: 'Set the regulator to your battery type before connecting panels: on a Victron 12 V, LiFePO4 is preset 7 (absorption 14.2 V, float 13.5 V); default lead-acid preset is 14.4 V / 13.8 V. Connect the battery first, then the panels. Keep panel open-circuit voltage (Voc), including cold mornings, under the regulator\'s first number (100 V on a 100/30). Fuse every positive wire close to the battery.',
  why: '<p>A small 12 V system (panels, a regulator and a battery) runs lights, a fridge, radios, phones, a water pump and a CPAP indefinitely without fuel. It is the most useful power system after a collapse because it has almost no moving parts. Victron and REDARC gear is in thousands of Australian caravans, boats and sheds, so it is the gear you are most likely to find and repair.</p>',
  how: '<p>Solar panels make DC power whenever light hits them, but their voltage is wrong for charging a battery directly. An <b>MPPT regulator</b> (like a Victron SmartSolar) converts the panel\'s higher voltage down to the right charging voltage and squeezes out the most power; its name tells you its limits: a <b>100/30</b> takes up to <b>100 V</b> of panel voltage and gives up to <b>30 A</b> into the battery.</p><p>Charging happens in stages: <b>bulk</b> (full current), <b>absorption</b> (hold a set voltage while the current tapers off) and <b>float</b> (a lower voltage to keep it topped up). The right voltages depend on the battery chemistry, which is why you must set the battery type.</p><p>In a vehicle, a <b>DC-DC charger</b> (REDARC BCDC1225D: 25 A) charges a second (house) battery from the vehicle\'s alternator and from solar, while protecting the starting battery.</p><p><b>LiFePO4</b> batteries can be used to 80 to 90 % of their capacity, last thousands of cycles and are far lighter than lead-acid. They must not be charged below about 0 to 5 °C, and they have a built-in BMS (battery management system) that disconnects them if something goes wrong.</p>',
  need: { tools: ['Multimeter (DC volts and amps)', 'Proper crimp tool for cable lugs (hammer crimpers are a fire risk) and heat-shrink', 'Wire strippers, screwdrivers, socket set', 'MC4 crimp tool and spanners for solar plugs', 'Phone with the VictronConnect app (free) for Smart models'],
    parts: ['Cable sized for the current and length (see the 12 V cable calculator in Tools)', 'Fuses or circuit breakers for every positive cable, as close to the battery as possible (ANL, MIDI or MEGA fuse)', 'A battery isolator switch', 'MC4 solar connectors (genuine Stäubli MC4 or the brand on your panels)', 'Cable lugs sized for the cable and the stud'] },
  safety: ['A 12 V battery can deliver hundreds of amps: a spanner across the terminals glows red and burns. Remove rings and watches; disconnect the negative first.', 'Every positive cable from a battery needs a fuse close to the battery, sized to protect the cable.', 'Solar panels make voltage whenever light hits them. Cover them or disconnect at the panel before working on panel wiring. Several panels in series can exceed 100 V DC: that can kill.', 'Wiring a solar system to a house or anything 240 V AC is licensed electrical work. This chapter covers stand-alone 12 V and 24 V systems only.'],
  steps: [
    ['Plan the system', 'Add up the daily watt-hours of everything you will run (the power budget calculator in Tools). Size the battery to cover at least 2 days. Size the panels to replace a day\'s use in winter sun. Pick a regulator whose amps cover the panel watts (watts ÷ 14 V) and whose volts cover the panel Voc on a cold morning (Voc × 1.15 for safety).', 'A system that is too small runs the battery flat; a regulator that sees too much voltage is destroyed instantly.'],
    ['Mount the parts', 'Mount the regulator on a non-flammable surface, vertical, with 10 cm of air above and below, close to the battery (short battery cables). Keep the battery somewhere it won\'t get above 40 °C or freeze.', 'Regulators shed heat; long battery cables lose voltage and confuse the charging.'],
    ['Set the battery type first', 'On a Victron: use the VictronConnect app (Settings, Battery, Battery preset) or the rotary switch on the unit. For 12 V LiFePO4 choose LiFePO4 (rotary position 7: 14.2 V absorption, 13.5 V float) or the voltages your battery maker gives. On a REDARC BCDC, select the battery type with its link wire or setting as shown in the REDARC manual.', 'Lead-acid settings can overcharge a lithium battery and trip its BMS; lithium settings undercharge lead-acid.'],
    ['Connect the battery to the regulator', 'Fit the fuse in the positive cable near the battery. Connect regulator battery negative, then positive. The regulator lights up and detects 12 or 24 V.', 'Victron says connect the battery FIRST so the regulator knows the system voltage before panels feed it.'],
    ['Connect the panels', 'With the panel isolator off or panels covered, connect panel positive and negative to the regulator PV terminals. Check the polarity with the multimeter before connecting. Then switch on.', 'Reversed panel polarity or over-voltage can destroy a regulator.'],
    ['Watch it work', 'In VictronConnect, check panel volts and watts, battery volts and charge state (Bulk, Absorption, Float). Over a sunny day it should step through the stages.', 'This confirms the settings and wiring are right.'],
    ['Add a battery monitor', 'A shunt monitor (Victron SmartShunt or BMV-712, Enerdrive ePRO) on the battery negative counts amps in and out and shows % charge.', 'Battery voltage alone is a poor guide to lithium charge: lithium voltage barely changes from 90 % down to 20 %.']
  ],
  check: ['Battery reaches absorption voltage on a sunny day and drops to float.', 'Cables and lugs are cool under full load (feel them after an hour).', 'Fuses are the right size and close to the battery.', 'The fridge runs all night and the battery is still above 20 % by morning.'],
  mistakes: ['Connecting the panels before the battery.', 'Putting too many panels in series and going over the regulator\'s voltage limit on a cold morning.', 'No fuse on the battery positive.', 'Thin cable: the voltage drops, the fridge cuts out and the cable gets hot.', 'Charging lithium below freezing.', 'Mixing old and new batteries, or different types, in one bank.'],
  faults: [
    ['Regulator shows no panel power', 'Night, shade, loose MC4 plug, reversed polarity, or a blown panel fuse', 'Check Voc at the regulator end with a multimeter; fix connections.'],
    ['Battery never full', 'Too little panel for the load, shading, wrong battery type, or a thin cable', 'Do the power budget again; clear shade; check settings; upsize cables.'],
    ['Lithium battery switches off suddenly', 'BMS protection: too low, too high, too cold or too much current', 'Charge it (some need a charger to "wake" them); check the charge voltage and the load size.'],
    ['Error code on a Victron', 'Over-voltage, over-temperature, etc.', 'Look up the number in the Victron MPPT error code list (in the manual and the VictronConnect app).'],
    ['DC-DC charger not charging from the vehicle', 'Ignition trigger wire not connected (on smart alternators), or the input voltage too low', 'Connect the blue ignition wire as the REDARC manual shows for smart alternators; check input cable size.']
  ],
  models: [
    ['Victron SmartSolar MPPT 100/30, 100/50', '100 V max panel voltage, 30 or 50 A charge. Built-in Bluetooth. Rotary switch presets plus app.'],
    ['Victron BlueSolar MPPT', 'Same regulator without Bluetooth (needs a VE.Direct dongle for the app).'],
    ['Victron 150/35 up to 250/100', 'For larger arrays and 24 or 48 V systems.'],
    ['REDARC BCDC1225D', '25 A DC-DC charger with built-in MPPT solar input. The common ute and camper charger.'],
    ['REDARC BCDC1240D', '40 A version for bigger lithium banks.'],
    ['Enerdrive DC2DC, Projecta IDC25', 'Equivalent DC-DC chargers.']
  ],
  spares: [
    ['Fuse for 30 A regulator output', 'Fuse rated for the cable (for example 40 A for 6 mm² on a 100/30)', 'Any DC-rated fuse or breaker of the right rating. Never a bigger fuse to stop it blowing.'],
    ['MC4 connectors', 'Genuine Stäubli MC4', 'Cheap "MC4-compatible" plugs work but can overheat when mixed with genuine ones.'],
    ['Battery monitor', 'Victron SmartShunt', 'Enerdrive ePRO, or a cheap shunt meter.'],
    ['Regulator', 'Same model', 'Any MPPT regulator with enough volts and amps and a LiFePO4 setting. In an emergency, a PWM regulator works with panels whose voltage is close to battery voltage (36-cell "12 V" panels).']
  ],
  manuals: [
    { n: 'Victron SmartSolar MPPT 100/30 and 100/50 manual', lic: 'lookup', where: 'victronenergy.com, Support and downloads, Manuals (free, online and PDF). The VictronConnect app also links to it.' },
    { n: 'Victron "Wiring Unlimited" book', lic: 'lookup', where: 'victronenergy.com, free PDF: cable sizing, fusing and system design.' },
    { n: 'REDARC BCDC1225D / BCDC1240D installation manual', lic: 'lookup', where: 'redarc.com.au, Support, Manuals.' },
    { n: 'NEETS Module 1: Matter, Energy and Direct Current', code: 'US Navy, public domain', lic: 'bundled', href: 'xapp:5/manual.html#f=neets_1.pdf&t=NEETS Module 1' }
  ],
  pro: '<p>Anything that connects to 240 V AC (inverters wired into a building, grid-tied solar, house batteries) must be installed by a licensed electrician (and for grid systems, a Solar Accreditation Australia installer). Stand-alone 12 V and 24 V extra-low-voltage work is legal DIY in most states, but it can still start fires: fuse it and size the cable.</p>',
  see: [['Solar power', 'books.html#power/solar'], ['12 V systems', 'books.html#power/twelve'], ['Batteries', 'books.html#power/batteries'], ['Inverters', 'books.html#power/inverter']],
  note: 'Victron preset voltages from the SmartSolar MPPT 100/30 and 100/50 manual battery presets table (12 V values).'
}));
A.push(G.ch({ id: 'outboard_small', icon: '🚤', t: 'Small outboards: Yamaha, Mercury, Tohatsu and Suzuki (2 to 30 hp)',
  k: 'outboard yamaha 15 2 stroke 15fmhs 9.9 mercury tohatsu suzuki df15 4 stroke impeller water pump gear oil lower unit anode tell tale flush salt service 100 hour b7hs-10 tcw3',
  brands: 'Yamaha 15 hp, 9.9 hp, 8 hp and 4 hp two-strokes and four-strokes; Mercury and Mariner small outboards; Tohatsu (which also built many small Mercury and Nissan models); Suzuki DF9.9 to DF30.',
  q: 'Every trip: flush with fresh water and check the tell-tale stream. Every 100 hours or yearly: change the gear oil (fill from the BOTTOM hole until it comes out the top), replace the water pump impeller every 1 to 2 years, check the anodes, grease the swivel and tilt points, replace the plugs. Two-strokes need the fuel mixed at the ratio on the cowling or in the manual, with TC-W3 outboard oil.',
  why: '<p>A small outboard is how people get across rivers, out to fish, and along the coast when roads are cut. Salt water eats engines that are not looked after. The jobs in this chapter are the ones that keep a small outboard alive for decades, and they need only hand tools.</p>',
  how: '<p>The powerhead (engine) sits on top and drives a vertical shaft down to the lower unit (gearbox) and propeller. Sea water is pumped up through the leg by a rubber <b>impeller</b> pump just above the gearbox, cools the engine, and comes out the <b>tell-tale</b> (the small stream at the back). If the impeller fails the engine overheats in minutes. <b>Anodes</b> (zinc or aluminium blocks) corrode instead of the engine. The gearbox is full of gear oil; seals keep the water out.</p><p>Small two-strokes are light and simple; four-strokes are quieter, use less fuel and have an oil sump that needs changing.</p>',
  need: { tools: ['Flat-blade screwdriver (gear oil plugs), socket set', 'Plug spanner', 'Gear oil pump or tube', 'Flushing muffs ("earmuffs") or a flushing bucket', 'Grease gun with marine grease'], parts: ['Outboard gear oil (hypoid SAE 90 or the grade in your manual) and new drain/vent plug washers', 'Water pump impeller kit for your model', 'Spark plugs for your model', 'Anodes', 'Fuel filter', 'Two-stroke: TC-W3 outboard oil. Four-stroke: engine oil and oil filter as listed for your model'] },
  safety: ['Never run an outboard out of water without flushing muffs: the impeller burns out in seconds.', 'Never start it in gear, and keep everyone away from the propeller. Remove the kill-switch lanyard when working on it.', 'Wear the kill-switch lanyard whenever you drive.'],
  steps: [
    ['Flush after every salt-water trip', 'Fit flushing muffs over the water intakes with the hose on, then start the engine (in neutral) and run it at idle for 5 to 10 minutes. Check the tell-tale stream. Some newer models have a hose fitting so you can flush without running.', 'Salt crystals block the cooling passages and cause corrosion.'],
    ['Change the gear oil (every 100 hours or yearly)', 'Engine upright. Put a tray under the leg. Remove the lower (drain) screw, then the upper (vent) screw, and let it drain. Look at the old oil: milky = water is getting in past a seal; metal flakes = gear wear. Pump new gear oil in through the LOWER hole until it comes out the upper hole. Fit the upper screw first, then remove the pump and quickly fit the lower screw. New washers on both.', 'Filling from the bottom pushes air out and fills the gearbox completely.'],
    ['Replace the water pump impeller (every 1 to 2 years)', 'Mark the leg position. Disconnect the gear shift linkage (method varies by model: see the manual). Undo the bolts holding the lower unit and pull it down. Remove the pump housing, take out the old impeller and its key, check the wear plate. Fit the new impeller turning it in the direction of shaft rotation as you push the housing on (vanes curl the right way). Grease the shaft splines and refit the lower unit, making sure the water tube goes into the pump grommet.', 'A cracked or set impeller pumps weakly long before it fails completely.'],
    ['Check the anodes', 'Look at the anodes on the leg and transom bracket. Replace when half worn away. Don\'t paint them.', 'They protect the aluminium leg from electrolysis.'],
    ['Replace the spark plugs', 'Use the plug in your manual (for example NGK B7HS-10 on many small Yamaha two-strokes). Gap as the manual says.', 'Outboard plugs foul from idling and oil.'],
    ['Grease everything that pivots', 'Grease the swivel bracket, tilt tube and steering pivots at the grease nipples until fresh grease shows.', 'Salt water seizes them solid.'],
    ['Four-strokes: change the engine oil and filter', 'As the manual says (usually every 100 hours or yearly).', 'Like a car engine.']
  ],
  check: ['Strong, warm (not hot) tell-tale stream within a few seconds of starting.', 'Gear oil comes out clean, not milky.', 'Shifts smoothly into forward and reverse.', 'Idles steadily in gear.'],
  mistakes: ['Running it on the trailer without water.', 'Filling the gearbox from the top hole (air pocket, under-filled).', 'Forgetting to put the impeller key back.', 'Using car 2-stroke or chainsaw oil in an outboard: use TC-W3.', 'Leaving fuel in the carburettor for months.'],
  faults: [
    ['No tell-tale stream', 'Tell-tale hole blocked by salt or a spider; or impeller failed', 'Poke a wire into the tell-tale hole. If still none: stop and replace the impeller.'],
    ['Overheat alarm', 'Weed on the intake, impeller worn, thermostat stuck', 'Clear the intake; replace impeller; check thermostat.'],
    ['Won\'t start', 'Kill lanyard not fitted, not in neutral, fuel line primer bulb not pumped up, tank vent closed, stale fuel', 'Fit lanyard, neutral, pump the bulb until firm, open vent, fresh fuel.'],
    ['Starts, then dies at idle', 'Gummed pilot jet in the carburettor', 'Clean the carburettor.'],
    ['Milky gear oil', 'Water past the prop shaft or shift seal', 'Replace the seals before the gears rust.'],
    ['Engine revs but boat goes slowly', 'Spun propeller hub, or wrong prop', 'Replace or rehub the propeller.']
  ],
  models: [
    ['Yamaha 15 hp two-stroke (15F)', 'Very common in Australia. Plug NGK B7HS-10 (check yours). 50:1 TC-W3 mix after running in, unless the manual for your model says otherwise.'],
    ['Yamaha F15 / F20 four-stroke', 'Oil sump and filter to change. Quieter, more economical.'],
    ['Mercury / Mariner 2 to 30 hp', 'Many small Mercury two-strokes and four-strokes were built by Tohatsu, so parts often cross over. Check by model and serial.'],
    ['Tohatsu M / MFS series', 'Common, cheap to run, widely available parts.'],
    ['Suzuki DF9.9 to DF30', 'Four-strokes, some with fuel injection.']
  ],
  spares: [
    ['Water pump impeller', 'Genuine kit for your model and serial (Yamaha, Mercury, Tohatsu)', 'Sierra and CEF aftermarket kits, by model and serial.'],
    ['Gear oil', 'Yamalube marine gear oil, Quicksilver gear lube', 'Any marine hypoid gear oil of the right grade. Not car gear oil in a pinch for long periods.'],
    ['Spark plug', 'Per manual (e.g. NGK B7HS-10)', 'Equivalent plug of the same type and heat range.'],
    ['Anodes', 'Genuine', 'Aftermarket zinc or aluminium anodes of the same shape; aluminium for fresh/brackish water.'],
    ['Two-stroke oil', 'Yamalube 2-M, Quicksilver', 'Any TC-W3 rated oil.']
  ],
  manuals: [
    { n: 'Yamaha outboard owner\'s manuals', lic: 'lookup', where: 'yamaha-motor.com.au, Marine, Owner\'s manuals: search by model. Service manuals are sold through dealers.' },
    { n: 'Mercury owner\'s manuals', lic: 'lookup', where: 'mercurymarine.com, Owners, Owner\'s manuals: enter serial number.' },
    { n: 'Tohatsu owner\'s manuals', lic: 'lookup', where: 'tohatsu.com, Support, Manuals.' },
    { n: 'NAVEDTRA 14050 Construction Mechanic Advanced', code: 'US Navy, public domain', lic: 'bundled', href: 'xapp:5/manual.html#f=navedtra_14050.pdf&t=NAVEDTRA 14050' }
  ],
  see: [['Outboards', 'books.html#water/outboard'], ['Boat repairs', 'books.html#water/repair']],
  note: 'General service steps follow Yamaha, Mercury and Tohatsu owner\'s manuals. Plug and oil types vary by model year: the manual for your serial number is the final word.'
}));
})();
