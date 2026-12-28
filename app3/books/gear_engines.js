/* gear_engines.js: real-brand guides for small engines, pumps, chainsaws and mowers (owner 17 Nov).
   Specs from: Honda GX120/160/200 owner's manual 00X37-Z4V-6000; STIHL MS 210/230/250 instruction manual 0458-208-8621;
   Briggs & Stratton spark plug guide. Laid out by guidekit.js. */
(function () {
  var G = window.Guide, A = (window.GEAR = window.GEAR || []);
A.push(G.ch({ id: 'honda_gx', icon: '⚙️', t: 'Honda GX160 / GX200 engines and water pumps (and the clones)',
  k: 'honda gx120 gx160 gx200 gx390 water pump wb20xt wb30xt wh20 fire fighter pump davey firefighter transfer pump 168f clone loncin lifan 6.5hp 196cc oil alert sediment cup mechanical seal impeller priming foot valve',
  brands: 'Honda GX120, GX160, GX200 (and the bigger GX270, GX390), the engines on Honda WB20XT / WB30XT transfer pumps, WH20 fire pumps, Davey Firefighter pumps, compactors, log splitters and concrete mixers. Also the Chinese "168F / 6.5 hp / 196 cc" copies (Loncin, Lifan, Kipor and many no-name brands), which share most parts.',
  q: 'Oil: 10W-30, GX160 0.58 L, GX200 0.6 L, check before every start. Plug: NGK BPR6ES or DENSO W20EPR-U, gap 0.7 to 0.8 mm. Change oil after the first 20 hours, then every 100 hours or 6 months. Clean the air filter every 50 hours. Pumps: always fill the pump body with water before starting, and never run it dry.',
  why: '<p>The Honda GX160 and GX200 are probably the most copied engines in the world. They drive most of the farm, fire and building machines in Australia: firefighting pumps on the back of utes, transfer pumps for tanks and dams, plate compactors, mixers and generators. Learn this one engine and you can keep dozens of machines going.</p><p>The Chinese copies (sold as 168F, 6.5 hp or 196 cc) are built to the same drawings, so carburettors, air filters, recoil starters, plugs and gaskets very often swap straight over. In a rebuild that matters: one box of spares can keep many machines alive.</p>',
  how: '<p>It is a single-cylinder, air-cooled, overhead-valve four-stroke. A flywheel magneto makes the spark, so there is no battery on most models. A float carburettor mixes fuel and air, and a mechanical governor holds the speed steady as the load changes. An Oil Alert switch on many models stops the engine if the oil gets low.</p><p>On a <b>centrifugal water pump</b> the engine spins an impeller. Water comes into the centre and is flung outwards into the volute (the snail-shaped casing) and out the outlet. A <b>mechanical seal</b> stops water leaking along the shaft. Centrifugal pumps can only suck water if the casing is full of water first ("primed"), and the seal is cooled by that water: run it dry and the seal burns out in a minute.</p>',
  need: { tools: ['10 mm and 12 mm spanners or sockets (drain plug and covers)', 'Spark plug spanner (21 mm / 13/16 in for BPR6ES)', 'Feeler gauge', 'Flat screwdriver', 'Container for oil, rags, funnel', 'For pumps: thread tape, hose clamps, spare camlock or hose tail gaskets'],
    parts: ['Engine oil 10W-30 (API SJ or later)', 'Spark plug NGK BPR6ES', 'Air filter element (paper plus foam on the standard dual filter)', 'Drain plug sealing washer', 'Sediment cup O-ring', 'For pumps: mechanical seal kit and volute O-ring for your pump model, a suction strainer'] },
  safety: ['Exhaust fumes: run outdoors only.', 'Hot muffler: let it cool before refuelling or servicing. Refuel with the engine off and away from sparks.', 'Spinning parts: keep hands and loose clothes away from the pulley, shaft or clutch.', 'Fire pumps: know your pump\'s pressure. A high-pressure hose that gets loose can whip and injure.'],
  steps: [
    ['Find out exactly what you have', 'Read the label on the engine (shroud or crankcase): model (GX160), type code (e.g. QX4) and serial number. For a pump, also read the pump label (e.g. WB20XT). Write them in this app\'s service log.', 'Parts are listed by model, type and serial. Clones often have no serial: measure the plug, filter and carburettor instead.'],
    ['Check the oil before every start', 'Engine level. Unscrew the filler cap/dipstick, wipe it, and check without screwing it in (just rest it in the neck). Oil should reach the upper limit (the edge of the filler neck). Top up with 10W-30.', 'This engine has no oil pump: a dipper splashes oil about. If the level is low the dipper misses and the engine seizes.'],
    ['Change the oil (first 20 hours, then every 100 hours or 6 months)', 'Run it warm. Put a tray under the drain plug. Remove the filler cap and drain plug and let it drain. Refit the drain plug with a new sealing washer, 18 N·m. Fill to the upper limit (GX160 0.58 L, GX200 0.6 L).', 'Warm oil carries the dirt out with it. A new washer stops a slow leak that can empty the engine.'],
    ['Clean the air filter (every 50 hours; every day in dust)', 'Remove the wing nut and cover. Separate the foam from the paper element. Tap the paper element on a hard surface or blow it out from the inside (no more than 30 psi). Never wash or brush the paper. Wash the foam in warm soapy water, dry it, oil it and squeeze it out. Wipe the filter case with a damp rag so no dirt falls into the carburettor. Refit.', 'Dust is what wears these engines out. The foam catches big dirt, the paper catches fine dust.'],
    ['Clean the sediment cup (every 6 months)', 'Fuel valve OFF. Unscrew the cup under the fuel valve, take out the O-ring and filter screen. Wash them in fresh petrol or a non-flammable solvent, dry, refit with a new O-ring. Fuel ON and check for leaks.', 'It traps water and rust before they reach the carburettor.'],
    ['Check the spark plug (every 6 months or 100 hours)', 'Remove the cap and plug. Clean light carbon, set the gap to 0.7 to 0.8 mm, screw in by hand, then 18 N·m (new plug half a turn past seated).', 'A worn plug makes hard starting and wastes fuel.'],
    ['Pumps: prime it before every start', 'Take the priming cap off the top of the pump and fill the casing with water to the top. Refit the cap tight. Check the suction hose has a strainer and no air leaks at the joints.', 'A dry pump cannot suck, and running dry cooks the mechanical seal.'],
    ['Pumps: start and check', 'Fuel ON, choke on if cold, throttle a third open, pull. Choke off as it warms. Give it up to 2 minutes to pull water up the suction hose (longer for long or high lifts). If it doesn\'t pick up, stop, top up the priming water and check the suction joints.', 'Most "pump won\'t pump" problems are air getting in on the suction side.'],
    ['Pumps: after use', 'Flush with clean water after pumping dirty or salt water. In frost, drain the casing through the drain plug.', 'Grit wears the impeller and seal; frozen water cracks the casing.']
  ],
  check: ['Starts in a few pulls; idles about 1,400 rpm; doesn\'t surge.', 'Oil level holds between services, with no blue smoke.', 'Pump: steady flow with no air bubbles; no drips from the drain hole under the seal.'],
  mistakes: ['Filling oil with the engine tilted, or screwing the dipstick in to check: you get a false reading.', 'Washing the paper air filter.', 'Running a pump dry "to see if it works": the seal is ruined.', 'Using a soft suction hose that collapses: suction hose must be the reinforced, non-collapsing kind.', 'Lifting water more than about 7 m: no surface pump can suck higher than that (it is atmospheric pressure). Put the pump nearer the water.', 'Leaving fuel in for months: gum blocks the main jet.'],
  faults: [
    ['Won\'t start', 'Fuel valve or switch off; low oil (Oil Alert); stale fuel; fouled plug', 'Check switches; top up oil; drain the carburettor bowl (drain screw on the bowl) and use fresh fuel; new plug.'],
    ['Runs only on choke', 'Main jet blocked by gummed fuel', 'Remove the float bowl (one 10 mm bolt), unscrew the main jet and clean it and the emulsion tube with carb cleaner. Clone carburettors cost little: fitting a new one is often quicker.'],
    ['Surges up and down', 'Partly blocked jet, air leak at the carburettor gasket, or a sticky governor linkage', 'Clean the carburettor, new gaskets, free the linkage.'],
    ['Lacks power, black smoke', 'Choked air filter or choke stuck', 'Clean or replace the filter.'],
    ['Pump runs but won\'t pick up water', 'Not primed; air leak on the suction side; blocked strainer; lift too high', 'Re-prime, tighten all suction joints and replace their gaskets, clear the strainer, move the pump closer to the water.'],
    ['Pump flow drops off over time', 'Worn impeller or clearance between impeller and volute insert', 'Replace the impeller and wear plate/volute insert.'],
    ['Water dripping from the pump body near the engine', 'Mechanical seal worn or burnt', 'Replace the mechanical seal (sold as a kit for your pump model).'],
    ['Hard to pull, then kicks back', 'Valve clearance too tight or the automatic decompressor not working', 'Check valve clearance (see Models table) or have a small-engine shop do it.']
  ],
  models: [
    ['Honda GX160', '163 cc, 3.1 L tank, oil 0.58 L. Valve clearance cold: on the current GX160 (UT2/RT2) intake 0.08 mm, exhaust 0.10 mm; older GX160s use 0.15 / 0.20 mm. Check the manual for your type.'],
    ['Honda GX200', '196 cc, 3.1 L tank, oil 0.6 L. Valve clearance cold: intake 0.15 mm, exhaust 0.20 mm.'],
    ['Honda GX120', '118 cc, 2.0 L tank, oil 0.56 L. Valve clearance 0.15 / 0.20 mm.'],
    ['Honda GX270 / GX390', 'Bigger (8 to 13 hp) versions on large pumps and generators. Same service ideas, more oil (about 1.1 L).'],
    ['Honda WB20XT / WB30XT', 'Transfer pumps (2 in and 3 in) with GX120 / GX160 engines. For moving lots of water, not high pressure.'],
    ['Honda WH20 and Davey Firefighter pumps', 'High-pressure fire pumps with twin or high-head impellers. They make less flow but enough pressure to reach a roof.'],
    ['168F / 6.5 hp / 196 cc clones', 'Copies of the GX160/GX200. Most parts swap with Honda parts and with each other. Quality varies, especially the carburettor and recoil.']
  ],
  spares: [
    ['Spark plug', 'NGK BPR6ES, gap 0.7 to 0.8 mm, 18 N·m', 'DENSO W20EPR-U (the Honda-listed alternative). Champion RN9YC is the usual cross-reference. Torch F6RTC fits most clones.'],
    ['Engine oil', 'SAE 10W-30, API SJ or later', 'Any 10W-30 or 10W-40 car oil; SAE 30 in hot weather.'],
    ['Air filter (dual element)', 'Honda paper element for GX120/GX160/GX200 (commonly 17210-ZE1-517) plus foam pre-filter', 'Aftermarket elements sold for "GX160 / GX200 / 168F" fit Honda and clones.'],
    ['Carburettor', 'Honda carburettor for your type (many variants)', '"GX160 / GX200 / 168F" aftermarket carburettors fit most; match the throttle and choke linkage holes.'],
    ['Recoil starter', 'Honda recoil assembly', 'GX160/GX200/168F aftermarket recoils fit. Cord: 4 mm starter cord.'],
    ['Drain plug washer', 'Honda 12 mm sealing washer', 'Any 12 mm aluminium or copper crush washer.'],
    ['Pump mechanical seal', 'Seal kit for your pump model and shaft size', 'Seal suppliers can match a seal by shaft diameter and seat size: measure them.'],
    ['Pump impeller', 'Impeller for your pump model', 'Only the right model fits: thread, diameter and vane shape must match.']
  ],
  manuals: [
    { n: 'Honda GX120 / GX160 / GX200 Owner\'s Manual', code: '00X37-Z4V-6000', lic: 'lookup', where: 'engines.honda.com (Honda Engines), Support, Manuals: free PDF. Honda Power Equipment Australia website, Support.' },
    { n: 'Honda GX120 / GX160 / GX200 Shop Manual', lic: 'lookup', where: 'Sold through Honda dealers; covers carburettor, governor and valve work in detail.' },
    { n: 'Honda WB20XT / WB30XT Owner\'s Manual', lic: 'lookup', where: 'Honda Power Equipment website, Support, Manuals: search "WB20".' },
    { n: 'TM 9-8000 Principles of Automotive Vehicles', code: 'US Army, public domain', lic: 'bundled', href: 'xapp:5/manual.html#f=tm_9_8000.pdf&t=TM 9-8000' }
  ],
  see: [['Pumps: transfer, fire and bore', 'books.html#power/pumps'], ['Small engines: how they work', 'books.html#land/small'], ['Honda EU22i generator', 'books.html#gear/honda_eu22i']],
  note: 'Specs from the Honda GX120/GX160/GX200 owner\'s manual (00X37-Z4V-6000). Aftermarket equivalents are common cross-references, not Honda approvals.'
}));
A.push(G.ch({ id: 'chainsaw_stihl_husq', icon: '🪚', t: 'STIHL and Husqvarna chainsaws: service, chain and sharpening',
  k: 'stihl ms170 ms180 ms 170 180 250 ms250 ms261 ms271 husqvarna 135 440 445 450 455 chainsaw chain bar sprocket sharpen file picco 63pm3 61pmm3 oregon 91px 2 stroke mix 50:1 bpmr7a carburettor idle chain brake',
  brands: 'STIHL MS 170, MS 180, MS 250 (and the bigger MS 261, MS 271, MS 291), Husqvarna 135, 440, 445, 450, 455 Rancher. The same ideas apply to Echo, Makita and the cheap no-name saws.',
  q: 'Fuel: 50:1 (20 mL of 2-stroke oil per litre of petrol), fresh, mixed in a marked can. Plug: NGK BPMR7A (STIHL also lists Bosch WSR 6 F), gap 0.5 mm. Chain must fit snug on the bar but still pull round by hand. File every tank of fuel: 3/8" Picco chain uses a 4.0 mm file, .325" a 4.8 mm file, 3/8" a 5.2 mm file, at 30°.',
  why: '<p>After a storm, a fire or a cyclone the chainsaw is the tool that opens roads, clears fences and makes firewood. STIHL and Husqvarna are the two brands you will find in nearly every farm shed and council depot in Australia, and parts and chains for them are everywhere.</p><p>Most chainsaw trouble is not the engine: it is a blunt chain, a loose chain, bad fuel, or a blocked air filter. A sharp chain cuts with the weight of the saw; a blunt one makes sawdust like flour, smokes and kicks.</p>',
  how: '<p>A small two-stroke engine (no oil sump: the oil is mixed in the fuel) drives a centrifugal clutch. At idle the clutch slips and the chain stops; as you open the throttle the clutch shoes fly out and grip the drum and sprocket. The chain runs around a bar; an automatic oil pump drips bar oil on it.</p><p>Each cutter tooth has a cutting edge (top plate) and, in front of it, a <b>depth gauge</b> (raker) that sets how deep the tooth bites. Sharpening the cutters and occasionally lowering the depth gauges keeps the chain cutting. The <b>chain brake</b> (the front hand guard) stops the chain in a split second if the saw kicks back.</p><p><b>Chain sizes</b> are described by pitch (distance between rivets: 1/4", 3/8" Picco/low profile, .325", 3/8"), gauge (thickness of the drive links: 1.1, 1.3, 1.5, 1.6 mm = .043, .050, .058, .063") and number of drive links. All three must match the bar and sprocket. They are stamped on the tail of the bar.</p>',
  need: { tools: ['Combination spanner (scrench) that came with the saw: plug socket and bar nut spanner', 'Round file and guide of the right size for your chain, plus a flat file and depth gauge tool', 'Small screwdriver for the chain tensioner and carburettor (some STIHL carburettors need a special splined tool)', 'Stiff brush, gloves, eye protection'],
    parts: ['2-stroke oil (STIHL HP / HP Ultra, Husqvarna XP, or any JASO FD / ISO-L-EGD oil) and fresh unleaded petrol', 'Bar and chain oil (not old engine oil)', 'Spare chain for your bar (at least two)', 'Spark plug NGK BPMR7A', 'Air filter for your model', 'Fuel filter (pickup) for your model'] },
  safety: ['Wear chainsaw chaps or trousers, steel-cap boots, helmet with visor and ear muffs, and gloves. Chainsaw cuts are deep and fast.', 'Never cut above shoulder height or with the bar nose (kickback zone).', 'Check the chain brake works before every use.', 'Felling trees is dangerous and in many places needs training. Leaning or storm-damaged trees, and anything near power lines, are jobs for a qualified arborist.', 'Refuel with the engine off, 3 m from where you will start it.'],
  steps: [
    ['Mix the fuel right', 'Use a marked fuel can. For 50:1, add 20 mL of 2-stroke oil per litre of petrol (100 mL for 5 L). Shake before each refuel. Mix only what you will use in a month.', 'Too little oil and the piston scores and seizes; too much and it smokes and fouls the plug. Mixed fuel goes stale in weeks.'],
    ['Check the chain brake', 'Start the saw on the ground. At idle, push the front hand guard forward to engage the brake, and blip the throttle for no more than 3 seconds: the chain must not move. Release by pulling the guard back.', 'This is your life-saver if the saw kicks back.'],
    ['Tension the chain (every time you refuel)', 'Engine off, gloves on. Loosen the bar nuts a turn. Lift the bar nose and turn the tensioner screw until the chain sits snug against the underside of the bar. Then tighten the bar nuts while still holding the nose up. Pull the chain round by hand: it should move freely.', 'A loose chain can jump off and lash; a tight one overheats and wears the bar and sprocket. New chains stretch: check often in the first half-hour.'],
    ['Sharpen the chain', 'Clamp the bar in a vice or a stump vice. Use the right file in a file guide. Hold the file level at the angle marked on the guide (usually 30° to the bar for normal chain), and push away from you, 3 to 5 strokes per tooth, the same number on every tooth. Do all the teeth on one side, then turn round and do the other side. Every 3 to 5 sharpenings, run the depth gauge tool over the rakers and file them flush with the tool (usually 0.65 mm below the cutters for 3/8" Picco and .325").', 'Same strokes keep all teeth the same length, so the saw cuts straight. If the rakers are too high the chain stops biting; too low and it grabs and kicks.'],
    ['Clean the air filter (daily in heavy use)', 'Remove the top cover. Take out the filter and tap or brush it clean, or wash in warm soapy water (STIHL fleece and Husqvarna nylon filters) and dry fully. Replace if torn.', 'A dirty filter is the commonest cause of a saw that loses power and runs rich.'],
    ['Clean the bar and sprocket (every day you use it)', 'Remove the sprocket cover, bar and chain. Clean the bar groove with a groove cleaner or old screwdriver, clear the oil hole, file any burr off the bar rails with a flat file, and turn the bar over so it wears evenly. Look at the sprocket: replace it when the teeth are worn more than about 0.5 mm, or with every second chain.', 'A blocked oil hole starves the chain; a worn sprocket wrecks new chains fast.'],
    ['Check the spark plug and fuel filter (every few months)', 'Plug: NGK BPMR7A, gap 0.5 mm. Fuel filter: hook it out of the tank with a bent wire on the fuel line and replace it if it is dark or hard.', 'A blocked fuel filter makes the saw die when you give it full throttle.'],
    ['Set the idle (only the idle)', 'With a clean air filter and warm engine, turn the idle screw (marked LA on STIHL, T on Husqvarna) until the engine idles smoothly and the chain does NOT move. Leave the H and L screws alone unless you know how: wrong settings burn the engine out.', 'Chain creeping at idle is dangerous.']
  ],
  check: ['The chain pulls round by hand but doesn\'t sag off the bar.', 'Cut a test log: it should throw chips, not dust, and cut straight without you pushing.', 'Hold the running bar over a light-coloured surface at full throttle for a few seconds: you should see a fine line of oil.', 'Chain stops completely at idle, and stops instantly with the brake.'],
  mistakes: ['Using straight petrol, or mixing 25:1 "to be safe" in a 50:1 saw.', 'Using old sump oil as bar oil: it is full of grit and wears everything.', 'Hitting dirt or a rock with the chain: it is blunt in one touch. Cut logs off the ground.', 'Fitting a new chain to a worn sprocket.', 'Filing at the wrong angle or with the wrong size file.', 'Fiddling with the H screw to "get more power": it leans the engine out and seizes it.'],
  faults: [
    ['Won\'t start', 'Stale fuel, flooded, switch off, or fouled plug', 'Fresh mix. If flooded: remove plug, pull over with the switch off to clear, dry plug, try without choke.'],
    ['Starts, then dies when you give it throttle', 'Blocked fuel filter, dirty air filter, blocked spark arrester screen, or carburettor too lean', 'New fuel filter, clean filters, clean the muffler screen. If still bad, carburettor service.'],
    ['Chain moves at idle', 'Idle too high, or clutch springs weak', 'Turn the LA / T screw down until the chain stops. Replace clutch springs if it still creeps.'],
    ['Cuts crooked', 'One side of the cutters sharper or longer, or bar rails worn uneven', 'File all teeth to the same length; dress or replace the bar.'],
    ['Makes dust, not chips, and smokes', 'Blunt chain or rakers too high', 'Sharpen; lower the rakers.'],
    ['Chain dry, bar hot and blue', 'Oil tank empty, oil hole blocked, or oil pump worn', 'Fill and clean. If still no oil, replace the oil pump or worm drive.'],
    ['Saw won\'t idle, dies when you let go of the throttle', 'Idle set too low, air leak, or dirty carburettor', 'Adjust LA / T; check the carburettor and intake boot for cracks.']
  ],
  models: [
    ['STIHL MS 170', '30.1 cc homeowner saw. 3/8" Picco (PM3) chain, usually 1.3 mm (.050") in Australia. 30 to 35 cm bar.'],
    ['STIHL MS 180', '31.8 cc, same chain as the MS 170. 35 to 40 cm bar. Some US models ship with the narrow 1.1 mm (.043") Picco Micro Mini (61 PMM3) chain: check the bar.'],
    ['STIHL MS 250', '45.4 cc, the classic farm saw. 3/8" Picco (PM3, PD3) or .325" (RM3) chain, 40 to 45 cm bar. Air filter and plug easy to reach.'],
    ['STIHL MS 261, 271, 291', 'Bigger farm and professional saws, usually .325" or 3/8" chain. Same service.'],
    ['Husqvarna 135, 440', '38 to 41 cc homeowner saws, usually 3/8" low-profile (H37/H38) or .325" chain.'],
    ['Husqvarna 445, 450, 455 Rancher', '45 to 55 cc farm saws, usually .325" chain in 1.3 or 1.5 mm gauge. The 455 Rancher is a big seller in Australia.']
  ],
  spares: [
    ['Spark plug', 'NGK BPMR7A (STIHL also lists Bosch WSR 6 F), gap 0.5 mm', 'Champion RCJ7Y (Husqvarna\'s listed plug on many models) fits both brands.'],
    ['3/8" Picco 1.3 mm chain', 'STIHL 63 PM3 (count the drive links, e.g. 55 for a 40 cm bar on an MS 180)', 'Oregon 91PX with the same number of drive links.'],
    ['3/8" Picco 1.1 mm chain', 'STIHL 61 PMM3', 'Oregon 90PX.'],
    ['.325" chain', 'STIHL 26 RM3 (1.6 mm) or Husqvarna H30 (1.5 mm)', 'Oregon 22BPX / 22LPX (1.6 mm, .063"), 21BPX / 21LPX (1.5 mm, .058"), 20LPX (1.3 mm, .050").'],
    ['3/8" full-size chain', 'STIHL 36 RS / RM (1.6 mm)', 'Oregon 75LPX / 75DPX (1.6 mm, .063").'],
    ['Round file', '3/8" Picco 4.0 mm (5/32"); .325" 4.8 mm (3/16"); 3/8" 5.2 mm (13/64")', 'Any brand file of the right diameter. Use it in a guide.'],
    ['2-stroke oil', 'STIHL HP Ultra or Husqvarna XP at 50:1', 'Any oil rated JASO FD or ISO-L-EGD at 50:1. Outboard (TC-W3) oil is NOT ideal for air-cooled saws.'],
    ['Bar oil', 'STIHL BioPlus or chain and bar oil', 'Any chain and bar oil; in an emergency, clean SAE 30 engine oil or vegetable oil (canola) for a short time.']
  ],
  manuals: [
    { n: 'STIHL MS 210, 230, 250 Instruction Manual', code: '0458-208-8621', lic: 'lookup', where: 'stihl.com.au, Service, Instruction manuals (free PDF). STIHL USA posts it too.' },
    { n: 'STIHL MS 170, 180 Instruction Manual', lic: 'lookup', where: 'stihl.com.au, Service, Instruction manuals.' },
    { n: 'STIHL Saw Chain and Guide Bar Maintenance (chain sharpening booklet)', lic: 'lookup', where: 'Free from STIHL dealers and stihl.com.au.' },
    { n: 'Husqvarna operator\'s manuals (135, 440, 450, 455 Rancher)', lic: 'lookup', where: 'husqvarna.com/au, Support, Manuals and downloads: search your model.' }
  ],
  see: [['Heavy machines and chainsaws', 'books.html#land/chainsaw'], ['Fuel: storing and mixing', 'books.html#land/fuel']],
  note: 'Specs from STIHL and Husqvarna instruction manuals. Oregon cross-references follow Oregon\'s own chain code system (first figures = pitch and gauge); always check pitch, gauge and drive link count against your bar.'
}));
A.push(G.ch({ id: 'mower_briggs_victa', icon: '🌱', t: 'Lawn mowers: Victa, Briggs & Stratton and Honda engines',
  k: 'victa briggs stratton 500e 550e 575ex 625e 675exi quantum classic sprint honda gcv160 gcv170 gcv190 lawn mower service blade sharpen spark plug rj19lm oil sae30 air filter carburettor primer bulb mower wont start',
  brands: 'Victa 2-stroke mowers (Powertorque, Mustang, Corvette, Vista) and Victa 4-strokes with Briggs & Stratton engines; Briggs & Stratton 450E, 500E, 550E, 575EX, 625E, 675EXi and older Quantum / Classic / Sprint side-valve engines; Honda GCV160 / GCV170 / GCV190 (in Honda, Rover and Masport mowers). Same ideas fit Rover, Masport and Cox.',
  q: 'Four-stroke: oil every 25 to 50 hours (SAE 30 in summer or 10W-30 all year, about 0.5 to 0.6 L, to the FULL mark), clean the air filter, sharpen the blade. Side-valve Briggs plug: Champion RJ19LM, gap 0.76 mm (0.030"). Victa 2-strokes: no oil sump, fuel is pre-mixed: use the ratio on the Victa\'s fuel cap or manual (most later Victa 2-strokes run 25:1). A mower that won\'t start usually has stale fuel.',
  why: '<p>A mower is often the first engine anyone learns to fix, and a working mower engine is a valuable power source: people have used them to drive pumps, generators, saws and go-karts. Keeping grass short around a house is also bushfire and snake protection.</p>',
  how: '<p>Walk-behind mowers use a vertical-shaft engine with the blade bolted straight to the crankshaft. The blade is the flywheel\'s partner: a bent blade shakes the whole machine. Four-strokes have an oil sump with a dipstick. Victa\'s famous 2-strokes have no sump: the oil is in the fuel. Most mowers use a primer bulb instead of a choke: pressing it squirts fuel into the carburettor for a cold start.</p><p>Briggs & Stratton\'s older engines (Classic, Sprint, Quantum) are side-valve ("L-head"); the newer E-series and EX-series are overhead valve (OHV). They use different spark plugs.</p>',
  need: { tools: ['Spark plug socket (5/8" / 16 mm for most mowers)', 'Socket for the blade bolt (often 5/8" or 14 to 17 mm)', 'Block of wood to stop the blade turning', 'Flat file or bench grinder for the blade', 'Container for oil, rags'], parts: ['Mower oil SAE 30 or 10W-30 (4-strokes)', '2-stroke oil (Victa 2-strokes)', 'Spark plug for your engine', 'Air filter for your engine', 'Fresh unleaded petrol (and stabiliser if storing)'] },
  safety: ['<b>Pull the spark plug lead off before you touch the blade.</b> A half-turn of the blade can fire the engine.', 'Tip a 4-stroke mower with the spark plug UP (air filter up), never on the filter side, or oil floods the filter and carburettor.', 'Wear gloves: blades are sharp even when blunt.', 'Never mow with people or pets nearby: mowers throw stones like bullets.'],
  steps: [
    ['Identify the engine', 'Briggs & Stratton: the model, type and code numbers are stamped on the engine (on the shroud or a sticker near the plug). Honda: label on the engine. Victa: model on the deck and engine.', 'Plugs, filters and carburettors are all sold by those numbers.'],
    ['Change the oil (four-strokes, every 25 to 50 hours or each season)', 'Run it for a few minutes. Plug lead off. Tip the mower on the side with the spark plug up and drain the oil out of the filler tube into a tray (or use a drain plug if fitted). Stand it level and fill slowly to the FULL mark, checking with the dipstick screwed in or not as the dipstick says.', 'Short mowing runs, dust and grass clippings dirty the oil quickly.'],
    ['Clean or replace the air filter', 'Remove the cover. Foam: wash, dry, oil lightly and squeeze. Paper: tap clean, replace if dirty or oily.', 'Mowers live in dust: a clogged filter makes them run black and rough.'],
    ['Sharpen and balance the blade', 'Plug lead off, tip the mower (plug up). Wedge a block of wood so the blade can\'t turn. Undo the blade bolt(s) and note which way up the blade goes. File the cutting edge at its original angle, the same on both ends. Hang the blade on a nail through its centre hole: if one end drops, file a bit more off that end until it balances. Refit and tighten firmly. Victa disc mowers: replace the small swinging blades in pairs and use new bolts.', 'A sharp blade cuts grass cleanly; a blunt one tears it. An unbalanced blade shakes the engine apart.'],
    ['Replace the spark plug each season', 'Fit the right plug, gap it, and hand-start it before tightening.', 'Cheap, and the commonest cause of hard starting after fuel.'],
    ['Store it properly', 'For winter, either run it dry or add stabiliser and run it a few minutes. Clean the grass from under the deck.', 'Stale fuel is the number one cause of "it won\'t start in spring".']
  ],
  check: ['Starts in one to three pulls after priming.', 'Runs smoothly without hunting.', 'Cuts cleanly with no shaking.'],
  mistakes: ['Tipping a 4-stroke on its air-filter side.', 'Putting 2-stroke mix in a 4-stroke, or straight petrol in a Victa 2-stroke.', 'Refitting the blade upside down: it will not cut and will throw grass forward.', 'Overfilling oil: it smokes and floods the filter.'],
  faults: [
    ['Won\'t start', 'Stale fuel, dead plug, blocked air filter, primer bulb cracked', 'Fresh fuel, new plug, clean filter, new primer bulb.'],
    ['Starts then dies', 'Blocked main jet, blocked fuel cap vent, water in fuel', 'Clean the carburettor; loosen the fuel cap to test the vent.'],
    ['Hard to pull or kicks back', 'Blade loose or bent, flywheel key sheared after hitting something', 'Tighten or replace the blade. A sheared key makes timing wrong: replace the key.'],
    ['Lots of white or blue smoke', 'Tipped the wrong way, or overfilled', 'Correct the oil, clean the filter. It clears after a few minutes.'],
    ['Shakes badly', 'Bent or unbalanced blade, or bent crankshaft', 'Replace the blade. If the shaft is bent (blade wobbles), the engine usually needs a new crankshaft.']
  ],
  models: [
    ['Briggs & Stratton Classic, Sprint, Quantum', 'Older side-valve (L-head) engines. Plug Champion RJ19LM family (B&S 802592S), gap 0.030" (0.76 mm). Quantum: check the code date: later Quantums use RJ19LMC or RJ2YLE at 0.020".'],
    ['Briggs & Stratton 450E to 675EXi', 'Newer OHV engines. Different plug from the old side-valves: read the plug type on the engine or in the manual. EX "ReadyStart" models have no primer.'],
    ['Honda GCV160 / 170 / 190', 'Overhead-cam engines in Honda, Rover and Masport mowers. Plug NGK BPR5ES or BPR6ES (check your manual).'],
    ['Victa 2-strokes', 'Simple and tough. No sump. Fuel mix as stated by Victa for your model.']
  ],
  spares: [
    ['Spark plug (Briggs side-valve)', 'Champion RJ19LM, B&S 802592S, gap 0.76 mm', 'NGK BR2LM; Torch E6RTC on many clones.'],
    ['Oil', 'SAE 30 (above about 5 °C) or 10W-30', 'Any car oil of the same grade.'],
    ['Blade', 'Genuine blade for your deck size', 'Aftermarket blades by deck size and centre hole shape; the length and mounting must match exactly.'],
    ['Air filter', 'Genuine filter for your engine series', 'Aftermarket by engine series; a washed and oiled foam filter cut to size in an emergency.'],
    ['Primer bulb', 'Genuine for your carburettor', 'Aftermarket bulbs by diameter.']
  ],
  manuals: [
    { n: 'Briggs & Stratton operator\'s manuals', lic: 'lookup', where: 'briggsandstratton.com (Australia site), Support, Manuals: enter the model number from the engine.' },
    { n: 'Victa owner\'s manuals', lic: 'lookup', where: 'victa.com/au, Support, Manuals: search by mower model.' },
    { n: 'Honda GCV160 / GCV190 owner\'s manual', lic: 'lookup', where: 'Honda Engines website, Support, Manuals.' }
  ],
  see: [['Small engines: how they work', 'books.html#land/small'], ['Honda GX160 / GX200 engines', 'books.html#gear/honda_gx']],
  note: 'Briggs & Stratton plug data from Briggs & Stratton\'s spark plug guide.'
}));
})();
