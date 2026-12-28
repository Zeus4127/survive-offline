/* depth_land.js: Quick answers and in-depth sections for Machines: Land (owner 15 Nov: full detail, nothing cut).
   Each entry sets the chapter's quick answer (q) and adds an "In depth" section (d) under the existing text. */
(function () {
  var D = {
    daily: { q: 'Cold engine, flat ground: oil, coolant (bottle only), brake fluid, belts and hoses, tyres including the spare, lights, and a look underneath for fresh drips. Five minutes prevents most roadside breakdowns.',
      d: `<h3>What each check tells you</h3>
<table><tr><th>Check</th><th>Normal</th><th>Warning sign</th><th>What it means</th></tr>
<tr><td>Engine oil</td><td>Between marks, amber to brown</td><td>Milky, frothy</td><td>Coolant mixing with oil: head gasket or oil cooler. Don't drive far.</td></tr>
<tr><td></td><td></td><td>Smells of fuel, thin</td><td>Fuel diluting the oil (injector or many short trips). Change oil soon.</td></tr>
<tr><td></td><td></td><td>Gritty, black sludge</td><td>Overdue service. Change oil and filter.</td></tr>
<tr><td>Coolant</td><td>Between MIN and MAX, coloured</td><td>Brown, rusty, oily film</td><td>Corrosion or oil contamination. Flush the system.</td></tr>
<tr><td>Brake fluid</td><td>Clear to light amber</td><td>Dark brown, level dropping</td><td>Old fluid absorbs water (boils under hard braking); a drop means pads worn or a leak.</td></tr>
<tr><td>Belts</td><td>Firm, no cracks</td><td>Squeal on start, glazing</td><td>Loose or worn: adjust or replace before it snaps.</td></tr>
<tr><td>Tyres</td><td>Even wear</td><td>Inside or outside edge worn</td><td>Wheel alignment out. Centre worn: over-inflated; both edges: under-inflated.</td></tr></table>
<h3>Before a remote trip (add these)</h3>
<ul><li>Air filter: tap it out or replace; carry a spare for dusty roads.</li>
<li>Wheel bearings: jack each wheel, rock it top and bottom; any play or grinding needs attention.</li>
<li>Steering and suspension: look for split rubber boots, leaking shocks, cracked springs.</li>
<li>Battery: load test or at least check voltage (12.6 V+ rested).</li>
<li>Recovery points, jack and wheel brace actually fit and work on this vehicle.</li>
<li>Diff and gearbox oil: check after any deep water crossing.</li></ul>
<h3>Service intervals (typical, check your handbook)</h3>
<ul><li>Engine oil and filter: 10,000 to 15,000 km, halve it for dusty, towing or short-trip use.</li>
<li>Air filter: 20,000 to 40,000 km, far sooner in dust.</li>
<li>Coolant: every 2 to 5 years. Brake fluid: every 2 years.</li>
<li>Timing belt (if fitted): usually 90,000 to 150,000 km. A broken belt can destroy the engine.</li></ul>` },
    breakdown: { q: 'Get safe first. No crank = battery or connection. Cranks but won\'t fire = fuel, spark or air (or diesel needs bleeding). Overheating = heater on full, stop, wait 30 minutes before the cap. Red oil light = stop now.',
      d: `<h3>The fault-finding mindset</h3>
<p>Every engine needs four things: <b>fuel, air, compression and ignition</b> (spark in petrol engines; heat from compression in diesels), plus electricity to run the computer and starter. Work through them in the cheapest, easiest order: look, listen, smell before you pull anything apart.</p>
<h3>Sounds and smells</h3>
<table><tr><th>Sign</th><th>Likely cause</th></tr>
<tr><td>Fast clicking on key</td><td>Flat battery or bad terminal</td></tr>
<tr><td>Single loud clunk, no crank</td><td>Starter motor or its solenoid; a tap on the starter with a bar can free a stuck one</td></tr>
<tr><td>Squeal under load</td><td>Slipping belt</td></tr>
<tr><td>Sweet smell, steam</td><td>Coolant leak</td></tr>
<tr><td>Burning oil smell</td><td>Oil leak onto the exhaust</td></tr>
<tr><td>Rotten egg smell</td><td>Overcharged battery or catalytic converter problem</td></tr>
<tr><td>Grinding when braking</td><td>Pads worn to the metal</td></tr>
<tr><td>Knocking that rises with revs</td><td>Engine bearing or low oil: stop</td></tr></table>
<h3>Fuses and relays</h3>
<p>Most "dead" systems (fuel pump, lights, fan) are a fuse or relay. Swap the suspect relay with an identical one from a non-essential circuit (such as the horn) to test it. Carry a set of spare fuses of every rating your vehicle uses.</p>
<h3>Reading fault codes</h3>
<p>Cars from about 2006 have an OBD2 port under the dashboard. A cheap reader shows codes like P0300 (random misfire) or P0171 (running lean). Write the codes down before clearing them: they guide a mechanic later.</p>` },
    tyres: { q: 'Loosen nuts before jacking, jack only at the marked points on firm ground, never get under a car on a jack. Plug tread punctures with a kit; sidewall cuts can\'t be plugged. Drop pressures for sand (about 18 to 20 psi) and pump back up before bitumen.',
      d: `<h3>Reading a tyre</h3>
<p>Example: <b>265/70 R17 115S</b> = 265 mm wide, sidewall height 70% of width, radial, fits a 17-inch rim, load index 115 (1,215 kg per tyre), speed rating S (180 km/h). Light-truck (LT) tyres have stronger sidewalls for off-road and heavy loads.</p>
<p>The four-digit date code (for example 2324) means week 23 of 2024. Tyres older than about 6 years harden and crack, even with tread left.</p>
<h3>Choosing for the job</h3>
<ul><li><b>Highway terrain:</b> quiet, long-wearing, poor in mud.</li><li><b>All-terrain:</b> the best all-rounder for mixed outback driving.</li><li><b>Mud-terrain:</b> chunky, great in mud and rock, noisy and wear faster on bitumen.</li></ul>
<h3>Off-road pressures: the reasons</h3>
<p>Halving pressure makes the footprint roughly twice as long, spreading the load and floating on sand. It also heats the tyre and lets it roll off the rim in sharp turns: keep speed down (under 40 km/h at sand pressures) and avoid hard turns.</p>
<h3>Plug kit in detail</h3>
<ol><li>Find the hole (soapy water). Mark it.</li><li>Pull the object with pliers.</li><li>Push the reamer in and out several times to clean the hole.</li><li>Thread a sticky plug halfway through the insertion tool's eye.</li><li>Push it in until about 1 cm shows, pull the tool straight out quickly.</li><li>Trim the plug, inflate, check with soapy water.</li></ol>
<p>Two or three plugs side by side can seal a bigger hole temporarily. Get it checked properly at a tyre shop.</p>` },
    '4wd': { q: 'Look over rough tracks on foot first, then drive slow and steady, straight up and down hills. Drop tyre pressures for sand. Never cross flood water, and never walk into a creek to check it. Stay with the vehicle if stuck.',
      d: `<h3>Reading terrain</h3>
<ul><li><b>Wheel ruts deeper than your clearance:</b> straddle them with one wheel on the hump, or drive the rut walls.</li>
<li><b>Washouts:</b> cross diagonally so only one wheel drops at a time.</li>
<li><b>Ledges and steps:</b> go up at an angle wheel by wheel, low range first gear, let the engine idle you up.</li>
<li><b>Side slopes:</b> keep the heavy side uphill, never stop broadside, unload roof racks.</li>
<li><b>Bulldust:</b> looks firm but hides holes. Slow down, follow existing tracks.</li></ul>
<h3>Diff locks and traction aids</h3>
<p>Without locks, a wheel in the air spins and the vehicle stops. Rear diff lock helps most on climbs; front lock makes steering heavy, use it only straight ahead. Engage locks before you need them, at a stop. Traction control works by braking the spinning wheel: keep steady throttle so it can work.</p>
<h3>Sand driving in depth</h3>
<ul><li>Drive early morning or after rain: cool damp sand is firmer.</li><li>Keep to the hard sand near the waterline on beaches, but watch for soft washouts at creek mouths.</li>
<li>Stopping: roll to a halt on flat or downhill so you can start again. Don't brake hard: it builds a sand wall in front of the tyres.</li>
<li>Crest dunes slowly: there can be a sharp drop behind. Fly a sand flag in dune country so others see you.</li></ul>
<h3>Mud driving in depth</h3>
<ul><li>Clear tread matters: mud-terrain tyres self-clean when spinning moderately.</li><li>Pick the line before you go; once committed, keep moving.</li><li>Clean radiator, brakes and driveshafts after: mud cooks on and unbalances shafts.</li></ul>` },
    recovery: { q: 'Self-recover first: stop spinning, let tyres down, dig, use boards. Snatch straps and winches only on rated recovery points, never a tow ball, with a damper and everyone well clear.',
      d: `<h3>Why recoveries kill</h3>
<p>A snatch strap stretches like a giant rubber band and stores huge energy. If a shackle, hook or tow ball fails, that energy fires the metal part like a bullet. People have died 30 m away. Soft shackles and dampers reduce the danger; distance and rated points prevent it.</p>
<h3>Rated gear explained</h3>
<ul><li><b>Snatch strap:</b> nylon, stretches about 20%. Rated breaking strength (for example 8,000 kg). Choose 2 to 3 × the stuck vehicle's weight.</li>
<li><b>Winch extension strap and tree protector:</b> polyester, little stretch: never use these to snatch.</li>
<li><b>Bow shackle:</b> marked WLL (working load limit, for example 4.75 t). Screw the pin in fully, then back a quarter turn so it doesn't seize.</li>
<li><b>Soft shackle:</b> rope loop, light, no metal to fly. Check for abrasion.</li></ul>
<h3>Winching step by step</h3>
<ol><li>Check the anchor: a tree at least 30 cm thick, as low as possible, with a tree protector strap.</li><li>Pull the cable out with the clutch disengaged, wearing gloves; keep 5 wraps on the drum.</li>
<li>Hook to the protector strap, hook facing up, latch closed. Lay a damper over the line.</li><li>Everyone clears at least 1.5 × the line length, away from the line's path.</li>
<li>Engine running, transmission in neutral or low gear gently helping. Winch in short bursts, watch the cable spool evenly.</li>
<li>When free, stop, chock the vehicle, then release tension before unhooking.</li></ol>
<h3>Improvised recovery</h3>
<ul><li>A high-lift jack can lift a wheel to pack rocks and branches under it (dangerous: keep hands and head out of its path).</li>
<li>A spare wheel buried sideways in a trench makes a winch anchor in open sand.</li><li>A hand winch (come-along) or block and tackle can move a light vehicle slowly when there is nothing else.</li></ul>` },
    small: { q: 'Fresh fuel, spark, air. Most dead small engines have stale fuel in the carby. Check the plug, clean the air filter, and clean or replace the carburettor. Never run engines indoors.',
      d: `<h3>How a 4-stroke works (suck, squeeze, bang, blow)</h3><p>Intake stroke draws in fuel and air; compression squeezes it; the spark ignites it, forcing the piston down; exhaust pushes the burnt gas out. The flywheel carries it round. A 2-stroke does the same in two strokes, using ports in the cylinder wall and crankcase pressure, which is why its oil must be in the fuel.</p>
<h3>Compression check without a gauge</h3><p>Pull the starter slowly: you should feel strong resistance once per turn (4-stroke) or every turn (2-stroke). No resistance = worn rings, stuck valve or blown head gasket.</p>
<h3>Carburettor clean, step by step</h3><ol><li>Photograph it before you start. Remove air filter housing, then the carby (2 bolts), noting the throttle and choke links.</li><li>Remove the float bowl (one bolt at the bottom). Check for varnish and water.</li><li>Remove the main jet and emulsion tube; spray carby cleaner through every hole until it comes out freely. A single strand from a wire brush clears blockages; never enlarge holes.</li><li>Check the float needle seat is clean and the float moves freely.</li><li>Reassemble with a new bowl gasket if it is torn.</li></ol>
<h3>Valve clearance</h3><p>Many small 4-strokes need valve clearance checked every 100 to 300 hours with feeler gauges (cold engine, piston at top of the compression stroke). Tight valves cause hard starting and burnt valves.</p>
<h3>Spares to keep for each engine</h3><ul><li>Spark plugs, air filter, fuel filter, pull-cord, carby or carby kit, oil.</li><li>For chainsaws: chain, bar, sprocket, files; for pumps: impeller and seals; for generators: brushes and AVR (if fitted).</li></ul>` },
    weld: { q: 'Stick welding is the best bush all-rounder: clean metal, short arc, steady drag. Helmet shade 10 to 13, leather and cotton, fire watch, never weld fuel containers, disconnect the battery on vehicles.',
      d: `<h3>Electrode and amps guide (stick, E6013 general purpose)</h3>
<table><tr><th>Rod size</th><th>Amps (approx.)</th><th>Steel thickness</th></tr>
<tr><td>2.0 mm</td><td>40 to 70</td><td>1.5 to 3 mm</td></tr><tr><td>2.5 / 2.6 mm</td><td>60 to 95</td><td>2 to 5 mm</td></tr>
<tr><td>3.2 mm</td><td>90 to 140</td><td>4 to 8 mm</td></tr><tr><td>4.0 mm</td><td>130 to 190</td><td>6 mm and over (multiple passes)</td></tr></table>
<p>E7018 low-hydrogen rods give stronger welds for structural work but must be kept dry (warm box or oven).</p>
<h3>Reading your weld</h3><ul><li><b>Good:</b> even ripples, slightly convex, blends into both edges, slag peels off.</li><li><b>Too cold:</b> tall narrow bead, sits on top, poor penetration: turn amps up or slow down.</li><li><b>Too hot:</b> wide, flat, undercut grooves at the edges, holes in thin metal.</li><li><b>Porosity (pin holes):</b> dirty metal, damp rods, too long an arc, wind.</li></ul>
<h3>Joint preparation</h3><ul><li>Under 3 mm: butt joint with a small gap.</li><li>3 to 6 mm: gap plus bevel one or both edges.</li><li>Thicker: full V bevel, several passes: a root pass, filler passes, cap.</li><li>Tack both ends first to stop the parts pulling as they heat.</li></ul>
<h3>Repairing cracked parts</h3><ol><li>Drill a small hole at each end of the crack to stop it spreading.</li><li>Grind a V along the crack.</li><li>Pre-heat thick or cast parts.</li><li>Weld in short runs, alternating ends, peening each run lightly while hot to relieve stress.</li><li>Cast iron needs nickel rods and slow cooling (bury it in dry sand or ash).</li></ol>
<p>Full reference: US Army TM 9-237 <i>Welding Theory and Application</i> in the <a href="books.html#library">Reference library</a>.</p>` },
    fuel: { q: 'Petrol keeps 3 to 6 months (12 with stabiliser), diesel 6 to 12 months if kept dry. Approved containers, stored outside living areas, oldest used first, filled on the ground. Check your state\'s home storage limits.',
      d: `<h3>Why fuel goes bad</h3><ul><li><b>Petrol:</b> the light parts evaporate (hard starting), and the rest oxidises into gum and varnish that blocks jets.</li><li><b>E10:</b> ethanol absorbs water; once saturated, a water-ethanol layer drops to the bottom and engines stall.</li><li><b>Diesel:</b> water condenses in partly full tanks; microbes grow at the fuel-water line, making slime and acids.</li></ul>
<h3>Making stored fuel last</h3><ul><li>Fill containers to about 95% (room to expand), seal tight, keep out of sun and heat.</li><li>Use a fuel stabiliser at the dose on the bottle, added when the fuel is fresh.</li><li>Diesel: biocide and water-separating filters; drain water from tank bottoms.</li><li>Label every container: fuel type, date, stabiliser yes or no. Track it in the <a href="tools.html#logs">fuel store log</a>.</li></ul>
<h3>Estimating fuel needs</h3><ul><li>Car or 4WD: from the range calculator below.</li><li>Generator: about 0.5 to 1 litre per hour at half load for a 2 to 3 kW unit.</li><li>Chainsaw: about 1 litre an hour of mix.</li><li>Outboard: roughly 10% of the horsepower in litres per hour at cruise (a 60 hp burns about 6 L/h; much more at full throttle).</li></ul>
<h3>Contaminated fuel</h3><p>Pour a sample into a clear jar and wait 10 minutes: water and dirt settle. A filter funnel (with a water-separating mesh) cleans fuel from drums. Sour-smelling petrol: use it diluted in small amounts in older engines or for cleaning parts, not in small engines.</p>` }
  };
  var b = Book.get('land'); if (!b) return;
  b.chapters.forEach(function (c) { var x = D[c.id]; if (!x) return; if (x.q) c.q = x.q; if (x.d) c.body += '<div class="depth"><h3 class="sec">In depth</h3>' + x.d + '</div>'; });
})();
