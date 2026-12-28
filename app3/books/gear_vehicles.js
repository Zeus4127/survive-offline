/* gear_vehicles.js: real-brand guide for servicing the most common Australian diesel 4WDs (owner 17 Nov).
   Filter kit contents checked against Ryco's catalogue (RSK15, RSK31C). Laid out by guidekit.js. */
(function () {
  var G = window.Guide, A = (window.GEAR = window.GEAR || []);
A.push(G.ch({ id: 'toyota_diesel_service', icon: '🛻', t: 'Toyota HiLux and LandCruiser 70 diesel: home service and fuel filter',
  k: 'toyota hilux landcruiser 70 76 78 79 series 1vd-ftv 1gd-ftv 2gd 1kd-ftv 1hz service oil filter fuel filter water separator bleed air filter ryco rsk15 rsk31c rsk2 r2651p a1522 r2657p z418 a1876 r2777p sakura wesfil dpf diesel',
  brands: 'Toyota LandCruiser 76, 78 and 79 Series (1VD-FTV 4.5 V8 diesel), HiLux 2015 on (1GD-FTV 2.8 and 2GD-FTV 2.4 diesel), HiLux 2005 to 2015 (1KD-FTV 3.0 diesel). The same steps work for the Ford Ranger, Isuzu D-Max, Mitsubishi Triton and Nissan Navara with their own filters.',
  q: 'Every 10,000 km (or 6 months): engine oil and oil filter. Drain the water separator whenever the warning light comes on, and at each service. Fuel filter every 20,000 to 40,000 km (sooner on dirty fuel) and bleed it afterwards. Ryco kits: LandCruiser 79 V8 up to 12/2019 = RSK15 (oil R2651P, air A1522, fuel R2657P); HiLux 2.8 / 2.4 2015 on = RSK31C (oil Z418, air A1876, fuel R2777P, cabin RCA333P); HiLux 3.0 2005 to 2015 = RSK2.',
  why: '<p>These two Toyotas are the backbone of Australian farms, mines, emergency services and outback travel. A diesel that is serviced on time runs 500,000 km. A diesel that gets water or dirt in its fuel can wreck its injectors and high-pressure pump in minutes: on a common-rail engine those parts cost thousands. That is why the fuel filter and water separator are the most important parts of this chapter.</p>',
  how: '<p>Modern common-rail diesels pump fuel at up to 2,000 bar or more to injectors that open in thousandths of a second. The gaps inside are finer than a hair, so the fuel must be perfectly clean and dry. Fuel goes from the tank through a <b>water separator / fuel filter</b> (with a water sensor that lights a dash warning) to the high-pressure pump. Air in the fuel lines stops the engine, which is why the fuel system must be <b>bled</b> after a filter change.</p><p>Engines from about 2016 on (1GD, 2GD, later 1VD) have a <b>DPF</b> (diesel particulate filter) that traps soot and burns it off on long runs. They need low-ash ("low SAPS") engine oil, or the DPF blocks.</p>',
  need: { tools: ['Socket set and the right size socket for the sump plug', 'Oil filter wrench (cup type for the filter on your engine)', 'Drain tray (at least 12 L), funnel, rags', 'Clear tube and a jar for draining the water separator', 'Gloves and safety glasses', 'Wheel ramps or stands on firm ground, wheels chocked (never just a jack)'],
    parts: ['Engine oil to the grade in the owner\'s manual (DPF engines need low-ash oil such as JASO DL-1 / ACEA C2-C3 or API CK-4 low-SAPS as Toyota lists)', 'Oil filter, sump plug washer', 'Fuel filter', 'Air filter', 'Or a Ryco / Sakura / Wesfil service kit for your exact model (they include the washer)'] },
  safety: ['Never get under a vehicle held up only by a jack. Use ramps or stands on firm ground, with wheels chocked.', 'Hot oil burns: warm, not hot, is right for draining.', 'Diesel on skin: wash it off; wear gloves.', 'Don\'t crank the starter for more than 10 seconds at a time when bleeding: let it cool for 30 seconds between tries.'],
  steps: [
    ['Get the right filters', 'Read your exact model code (VDJ79, GUN126R, KUN26 and so on) from the compliance plate or registration papers. Use the filter maker\'s online lookup (Ryco "Find my filter", Sakura, Wesfil) or buy the kit listed in this chapter. Compare the new filters with the old ones before fitting.', 'Filters that look alike can differ in thread, seal or bypass valve.'],
    ['Drain the engine oil', 'Warm the engine, park level, engine off. Remove the oil filler cap. Undo the sump plug and let it drain fully into the tray.', 'Warm oil runs out quickly and carries the dirt with it. Removing the filler cap lets air in so it drains freely.'],
    ['Change the oil filter', 'Undo the oil filter (spin-on on the HiLux GD; cartridge in a housing on the LandCruiser 1VD). For a cartridge, replace the housing O-ring that comes with the new element. Smear clean oil on the new seal. Spin-on: tighten by hand 3/4 of a turn after the seal touches. Cartridge housing: tighten to the torque on the housing or in the manual.', 'Oiling the seal stops it tearing; overtightening crushes it and makes it leak or impossible to remove.'],
    ['Refill and check', 'Fit the sump plug with a NEW washer and tighten firmly (to manual torque). Fill with the manual\'s quantity, start, run 1 minute, stop, wait 5 minutes, check the dipstick and top up to the upper mark. Check for leaks.', 'The filter soaks up oil on the first run, so the level drops.'],
    ['Drain the water separator', 'Find the separator (on the chassis rail or in the engine bay). Put a tube on the drain and a jar under it. Open the drain cock a few turns (on some, pump the priming knob) until clean diesel flows with no water. Close it.', 'Water in a common-rail system destroys the injectors and pump.'],
    ['Change the fuel filter', 'Unscrew the old element or bowl (cartridge or spin-on depending on model). Move the water sensor to the new filter if it is separate. Fit the new seal and filter. Do not pre-fill a filter with unfiltered fuel on the clean side.', 'Any dirt on the clean side goes straight to the injectors.'],
    ['Bleed the fuel system', 'Pump the hand primer on the filter head until it gets firm (often 30 to 100 strokes on Toyotas). Some models have a bleed screw: open it until bubble-free fuel comes out, then close. Start the engine. If it stumbles, stop and prime again. Then let it idle 5 minutes and check for leaks.', 'Air bubbles stop the high-pressure pump making pressure.'],
    ['Change the air filter', 'Unclip the airbox, remove the old filter, wipe the box clean with a damp cloth (never blow dirt into the intake side), fit the new filter seated all round, clip it shut.', 'A diesel breathes huge volumes of air; one gap in the seal lets dust in that sandblasts the engine.'],
    ['Write it down', 'Record the date, km and parts in this app\'s service log, and reset the service reminder if fitted.', 'You will need it for warranty, resale and your own memory.']
  ],
  check: ['Oil level on the upper mark after the 5-minute wait.', 'No leaks at the sump plug, oil filter or fuel filter.', 'No water separator warning light; engine idles smoothly.', 'Air filter box clipped all round.'],
  mistakes: ['Re-using the sump plug washer.', 'Two oil filter seals stuck together (the old one stuck on the engine): massive leak in seconds.', 'Normal (high-ash) oil in a DPF engine.', 'Pre-filling the fuel filter with dirty fuel.', 'Ignoring the water warning light.', 'Cranking for ages instead of priming: you can burn out the starter.'],
  faults: [
    ['Water in fuel warning light', 'Water in the separator', 'Drain it as above. If it comes back quickly, the fuel is contaminated: drain the tank.'],
    ['Engine won\'t start after a fuel filter change', 'Air in the system', 'Prime again until firm; check the filter is sealed.'],
    ['Power loss, "limp mode"', 'Blocked fuel filter, DPF full, or a sensor fault', 'Change the fuel filter. On DPF engines do a highway run or a manual DPF burn (button on later HiLux). Read fault codes with an OBD2 scanner.'],
    ['Oil level rising', 'Diesel getting into the oil (DPF regeneration that keeps being interrupted, or an injector fault)', 'Change the oil, do longer runs, have injectors checked.'],
    ['Ticking and black soot around injectors (HiLux 1KD 3.0)', 'Injector seals leaking ("black death")', 'Replace injector seals and clean before damage spreads.']
  ],
  models: [
    ['LandCruiser 76/78/79 (1VD-FTV 4.5 V8)', 'Ryco RSK15 kit (to 12/2019): oil R2651P (cartridge), air A1522, fuel R2657P, sump washer MS8024. Later DPF models: check by date.'],
    ['HiLux 2015 on (1GD-FTV 2.8, 2GD-FTV 2.4)', 'Ryco RSK31C kit: oil Z418 (spin-on), air A1876, fuel R2777P, cabin RCA333P. DPF: use low-ash oil and do regular highway runs.'],
    ['HiLux 2005 to 2015 (1KD-FTV 3.0, KUN16 / KUN26)', 'Ryco RSK2 kit. Watch for injector seal leaks.'],
    ['Older LandCruisers (1HZ, 1HD)', 'Mechanical or early electronic injection: far more tolerant of fuel quality. Parts in every outback town.']
  ],
  spares: [
    ['LandCruiser 79 V8 oil filter', 'Toyota genuine / Ryco R2651P', 'Sakura and Wesfil equivalents (look up by vehicle).'],
    ['LandCruiser 79 V8 fuel filter', 'Ryco R2657P', 'Sakura and Wesfil equivalents. Never run without one.'],
    ['HiLux GD oil filter', 'Ryco Z418', 'Toyota genuine, Sakura and Wesfil equivalents.'],
    ['HiLux GD fuel filter', 'Ryco R2777P', 'Toyota genuine or equivalents.'],
    ['Pre-filter (extra protection)', 'Not fitted by Toyota', 'An extra water-separating pre-filter kit (Ryco, Flashlube, Diesel Care) before the factory filter: very worthwhile in the outback.'],
    ['Engine oil', 'Grade per manual (e.g. low-ash 0W-30 / 5W-30 for DPF engines)', 'Any oil meeting the same spec. In an emergency any diesel engine oil beats running low; change it again soon.']
  ],
  manuals: [
    { n: 'Toyota owner\'s manual and service book', lic: 'lookup', where: 'In the glovebox; Toyota Australia also has owner\'s manuals online (myToyota).' },
    { n: 'Ryco filter catalogue and "Find my filter"', lic: 'lookup', where: 'rycofilters.com.au: search by vehicle or by part number.' },
    { n: 'Haynes and Gregory\'s workshop manuals (HiLux, LandCruiser)', lic: 'lookup', where: 'Auto parts shops and libraries.' },
    { n: 'TM 9-8000 Principles of Automotive Vehicles', code: 'US Army, public domain', lic: 'bundled', href: 'xapp:5/manual.html#f=tm_9_8000.pdf&t=TM 9-8000' },
    { n: 'NAVEDTRA 14050 Construction Mechanic Advanced (diesel fuel systems)', code: 'US Navy, public domain', lic: 'bundled', href: 'xapp:5/manual.html#f=navedtra_14050.pdf&t=NAVEDTRA 14050' }
  ],
  see: [['Toyota HiLux: weak points', 'books.html#models/hilux'], ['Toyota LandCruiser: weak points', 'books.html#models/landcruiser'], ['Diesel engines: repair by system', 'books.html#repair/diesel']],
  note: 'Ryco kit contents from Ryco\'s catalogue (RSK15, RSK31C). Filters change with model updates: check your exact vehicle in the filter maker\'s lookup.'
}));
})();
