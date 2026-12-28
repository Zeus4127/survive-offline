/* workout.js (SK Pro, 18 Nov 2026): new guide for SK Machines, Power & Build.
   "Work it out": how to fix a machine you have no manual for. Project rule of 18 Nov: when we cannot carry the perfect
   information for every model, teach people to work it out offline: a method, reading what is stamped on the thing,
   testing with basic tools, general figures that are safe when no spec exists, substitutes, and a logbook.
   Written in our own words. General figures are industry-standard values; a maker's own figure always wins. */
Book.add({
  id: 'workout', title: 'Work it out: fix it with no manual', icon: 'search',
  sub: 'A method, the codes stamped on every part, tests with a multimeter, and safe general figures',
  intro: 'No app can hold the manual for every machine ever made. This guide gives you the next best thing: the way mechanics think, how to read the information every part carries on its own surface, the handful of tests that find most faults, and the general figures to use when the real one is unknown.',
  chapters: [

  { id: 'method', icon: 'search', t: 'The method: how to find any fault',
    k: 'fault finding diagnosis troubleshooting method half split one change at a time symptom test cause fix',
    q: 'Stop, look and write the symptom down. Ask what changed just before it failed. Check the cheap, simple and common things first. Split the system in half and test the middle. Change one thing at a time and test after each change. Write down what you found so nobody has to find it twice.',
    body: `
<h3>Seven steps</h3>
<ol><li><b>Make it safe.</b> Engine off, key out, battery isolated if working on wiring, machine chocked and supported, pressure released.</li>
<li><b>Describe the symptom exactly.</b> Not "it's broken" but "cranks fast, will not fire, worse since it was refuelled yesterday". When does it happen: cold, hot, under load, in the wet, on bumps?</li>
<li><b>What changed?</b> New fuel, a repair, a knock, rain, a long time parked. Most faults follow a change.</li>
<li><b>Look, listen, smell, feel</b> before touching a tool. Leaks, loose plugs, chewed wires, burnt smell, a hot component, a belt missing. Half of all faults are visible.</li>
<li><b>Simple, cheap and common first.</b> Fuel in the tank, battery charged, fuses, connections tight and clean, filters, switches in the right place.</li>
<li><b>Split it in half.</b> Every system is a chain: tank, pump, filter, line, injector; or battery, fuse, switch, relay, wire, motor, earth. Test in the middle. If it is good there, the fault is downstream; if bad, upstream. Halve again. Ten links take four tests, not ten.</li>
<li><b>One change at a time,</b> then test. If you change three things and it works you have learned nothing, and if it gets worse you do not know why.</li></ol>
<h3>What every machine needs</h3>
<table><tr><th>Machine</th><th>Needs</th><th>So ask</th></tr>
<tr><td>Petrol engine</td><td>Fuel, air, spark at the right time, compression</td><td>Which one is missing?</td></tr>
<tr><td>Diesel engine</td><td>Clean fuel with no air in it, air, compression (heat), cranking speed</td><td>Is fuel reaching the injectors? Is it turning fast enough?</td></tr>
<tr><td>Electric circuit</td><td>A source, a complete path there and back, a load that works</td><td>Where does the voltage stop?</td></tr>
<tr><td>Hydraulics</td><td>Oil in the tank, a pump turning, no air, no leaks past seals</td><td>Is there pressure, and where is it lost?</td></tr>
<tr><td>Pump (water)</td><td>Prime, no air leak on the suction side, a clear inlet, the right rotation</td><td>Is it sucking air?</td></tr>
<tr><td>Fridge (compressor)</td><td>Power, airflow over the coils, door seal, gas charge</td><td>Does the compressor run? Is the condenser clean?</td></tr></table>
<h3>Swapping to prove a fault</h3>
<p>With no test gear, swap a suspect part with a known good one: two relays of the same number in the fuse box, a spark plug lead from another cylinder, the battery from the other vehicle. If the fault moves with the part, you have found it.</p>
<h3>The logbook</h3>
<p>One notebook per machine, kept with it: date, hours or kilometres, symptom, what was tested, what fixed it, part numbers used. In five years this book is worth more than the manual, because it is about this exact machine. Use the Machine logbook in Tools as well as paper.</p>
<h3>Common mistakes</h3>
<ul><li>Replacing parts on a guess. Test first: parts are now irreplaceable.</li>
<li>Assuming the last thing repaired is fine. Check your own recent work first.</li>
<li>Forgetting the earth side of a circuit. Half of electrical faults are bad earths.</li>
<li>Forcing things. If it will not come apart, there is a fastener, clip or left-hand thread you have not found.</li></ul>`,
    scale: { 1: '<p>Alone: write your steps as you go so you can retrace them, and never work under a load held only by a jack.</p>', 10: '<p>About 10: one person leads each repair, one logbook per machine, and whoever fixes it teaches someone else.</p>', 70: '<p>Up to 70: a workshop lead, a shelf of logbooks, a fault board listing every machine and its state, and apprentices on every job.</p>' },
    src: 'Our own words; standard diagnostic practice as taught in Australian automotive trade training (AUR training package)' },

  { id: 'readit', icon: 'info', t: 'Read it off the thing: codes on vehicles and parts',
    k: 'vin build plate tyre size date code battery cca fuse colour bearing number bolt grade belt number spark plug code oil grade decode',
    q: 'Almost every part carries its own specification. The VIN and build plate identify the vehicle and engine. Tyres, batteries, fuses, bearings, belts, bolts, spark plugs, bulbs and oil all have standard codes. Read the code and you can find or substitute the part from any other machine.',
    body: `
<h3>The vehicle: VIN and build plate</h3>
<ul><li>The <b>VIN</b> is 17 characters, on a plate in the engine bay or door pillar, stamped in the body, and visible through the windscreen on newer cars.</li>
<li><b>Characters 1 to 3</b> give the maker and country: J = Japan, 6 = Australia (6T1 Toyota, 6G1 Holden, 6FP Ford), M = Thailand, India and Indonesia (MR0 Toyota Thailand, MNA Ford Thailand, MPA Isuzu Thailand, MMA Mitsubishi Thailand), K = South Korea (KMH Hyundai, KNA Kia), W = Germany, S = United Kingdom, V = France and Spain, Z = Italy, L = China, 1, 4 and 5 = United States, 2 = Canada, 3 = Mexico.</li>
<li><b>Character 10</b> is the model year on vehicles built to the North American rule (many others leave it as a filler): 1 to 9 = 2001 to 2009, A = 2010, B = 2011, C = 2012, D = 2013, E = 2014, F = 2015, G = 2016, H = 2017, J = 2018, K = 2019, L = 2020, M = 2021, N = 2022, P = 2023, R = 2024, S = 2025, T = 2026. The same letters ran 1980 to 2000 (A = 1980 ... Y = 2000). I, O, Q, U and Z are never used.</li>
<li>The <b>build plate</b> (Australian compliance plate) gives the month and year built, the model code, engine code, paint and trim, and gross vehicle mass. The <b>engine code</b> (for example Toyota 1KD-FTV, 1HZ, 1GD-FTV; Ford P5AT; Isuzu 4JJ1; Nissan YD25, TD42; Holden LS1) is what parts are matched to, far more than the model name.</li>
<li>The <b>tyre placard</b> (door jamb or glovebox) gives tyre size and pressures. The <b>owner's handbook</b>, if it is still in the glovebox, has fluid types and capacities: take it.</li></ul>
<h3>Tyres</h3>
<p>Example: <b>265/65R17 112S</b>. 265 = width in mm. 65 = sidewall height as a percentage of width. R = radial. 17 = rim diameter in inches. 112 = load index (112 = 1,120 kg per tyre; 100 = 800 kg, 104 = 900, 108 = 1,000, 116 = 1,250, 121 = 1,450). S = speed rating (not important now). LT in front means light truck construction, stronger.</p>
<ul><li><b>Age:</b> the DOT code ends in four digits, week and year: 2319 = week 23 of 2019. Rubber over about 10 years old cracks and fails, even with full tread. Keep those for trailers and slow work.</li>
<li>A tyre fits another rim only if the rim diameter matches. Width can vary by a size or two.</li></ul>
<h3>Batteries</h3>
<ul><li><b>Voltage:</b> 12 V (6 cells) for cars; trucks often two in series for 24 V.</li>
<li><b>CCA</b> (cold cranking amps): starting power. Use the same or more.</li>
<li><b>Ah</b> (amp-hours): capacity. Deep cycle batteries are rated in Ah and are for slow drain, not starting, though they will start a small engine.</li>
<li><b>Size codes</b> (N70ZZ, NS70, DIN65, Group 27): case size and terminal position. Anything that fits the tray, clamps down and reaches the cables will work.</li>
<li>Date sticker or stamp: older than 5 years, expect less.</li></ul>
<h3>Blade fuses: colour is the rating</h3>
<table><tr><th>Amps</th><th>Colour</th><th>Amps</th><th>Colour</th></tr>
<tr><td>3</td><td>Violet</td><td>15</td><td>Blue</td></tr>
<tr><td>5</td><td>Tan</td><td>20</td><td>Yellow</td></tr>
<tr><td>7.5</td><td>Brown</td><td>25</td><td>Clear or white</td></tr>
<tr><td>10</td><td>Red</td><td>30</td><td>Green</td></tr></table>
<p class="danger">Never fit a bigger fuse, or wire or foil, to stop one blowing. The fuse protects the wire. A fuse that blows is telling you there is a short: find it. The wire burns next.</p>
<h3>Bearings</h3>
<p>Example: <b>6205-2RS</b>. The first digits are the type and series (6 = deep groove ball; 3 and 30000 series = taper roller). The last two digits times 5 give the bore in mm: 05 = 25 mm, 06 = 30 mm, 08 = 40 mm (except 00 = 10, 01 = 12, 02 = 15, 03 = 17). 2RS = rubber seals both sides, ZZ = metal shields, no suffix = open. Any maker's bearing with the same number fits (SKF, NSK, Koyo, FAG, Timken, NTN). Taper roller wheel bearings carry two numbers, cone and cup.</p>
<h3>Bolts</h3>
<ul><li><b>Metric:</b> the head is stamped 8.8, 10.9 or 12.9. Higher is stronger. Never replace a 10.9 or 12.9 (suspension, brakes, head bolts, flywheel) with an 8.8 or an unmarked bolt.</li>
<li><b>Imperial (inch):</b> radial lines on the head: none = low strength, 3 lines = Grade 5, 6 lines = Grade 8.</li>
<li><b>Size:</b> M10 x 1.5 means 10 mm thread diameter, 1.5 mm between threads. Measure the diameter with calipers and match the pitch against a known bolt held thread to thread against the light.</li>
<li>Japanese vehicles: M6 has a 10 mm head, M8 a 12 mm, M10 a 14 mm, M12 a 17 mm. European: M8 a 13 mm, M10 a 17 or 16 mm, M12 a 19 or 18 mm. American and older Australian vehicles use inch sizes.</li></ul>
<h3>Belts and hoses</h3>
<ul><li><b>Ribbed (serpentine):</b> 6PK1880 = 6 ribs, 1,880 mm long. Fewer ribs will run on a wider pulley in an emergency.</li>
<li><b>V-belts:</b> A, B, C or 13A, 17A give the width (A = 13 mm, B = 17 mm); the number is the length (A42 = 42 inches inside; 13A1100 = 1,100 mm).</li>
<li>No number readable: run a string round the pulleys and measure it.</li>
<li><b>Hose:</b> the bore in mm or inches and the pressure rating are printed along it. Fuel hose is marked for fuel (SAE J30R7 or R9): never use heater or water hose for fuel.</li></ul>
<h3>Spark plugs, bulbs, filters, oil</h3>
<ul><li><b>Spark plug</b> (NGK example BPR6ES): B = 14 mm thread, P = projected tip, R = resistor, 6 = heat range, E = 19 mm reach, S = standard electrode. Match thread, reach and seat type exactly; heat range within one step. A plug with too long a reach hits the piston.</li>
<li><b>Bulbs:</b> the base is stamped: H4, H7, H11 (headlights), 1157 or P21/5W (stop and tail), T10 or W5W (small wedge). Same code, any brand.</li>
<li><b>Filters:</b> every brand's number cross-references to the others (Ryco Z-numbers, Mann, Donaldson, Fleetguard, Wix, Baldwin). Failing that, match thread, gasket diameter and height. Keep the old filter to compare.</li>
<li><b>Oil:</b> 15W-40 means it flows like a 15 cold and protects like a 40 hot. API "C" grades (CI-4, CK-4) are for diesels, "S" grades (SN, SP) for petrol. A 15W-40 diesel oil is safe in nearly every older engine, petrol or diesel.</li></ul>
<h3>Electric motors and anything with a nameplate</h3>
<p>Volts, amps, watts or kW, phase (1 or 3), Hz, rpm and frame size are on the plate. More in Reading nameplates and finding parts that fit, in Restart what you find.</p>`,
    scale: { 1: '<p>Alone: photograph or copy every plate and code on your own vehicle and machines into the logbook now, while you can still read them.</p>', 10: '<p>About 10: a parts list for every machine, and a shelf of salvaged parts sorted by code.</p>', 70: '<p>Up to 70: a stores person who records salvaged bearings, belts, filters and batteries by number so they can be found.</p>' },
    src: 'ISO 3779 and 3780 (VIN and world manufacturer identifier); ADR compliance plate rules; Tyre and Rim Association of Australia standards manual (load index); ISO 15 (bearing bore codes); ISO 898-1 (bolt property classes); SAE J429 (inch bolt grades); NGK spark plug numbering chart; our own words' },

  { id: 'tests', icon: 'bolt', t: 'Tests with a multimeter and a few simple tools',
    k: 'multimeter test battery voltage charging voltage drop continuity test light compression test spark test fuel pressure vacuum',
    q: 'A cheap multimeter finds most electrical faults. Battery resting: 12.6 V full, 12.2 V half, under 12.0 V flat. Cranking: must stay above about 9.6 V. Engine running: 13.8 to 14.4 V means the alternator is charging. Find bad connections by measuring the voltage lost across them: more than 0.2 to 0.5 V is a fault.',
    body: `
<h3>The tools</h3>
<ul><li>A digital multimeter (any brand: Digitech from Jaycar, Kyoritsu, Fluke). Keep spare 9 V or AA batteries and a spare fuse for it.</li>
<li>A 12 V test light, jumper wire with clips, and a spare bulb with two wires as a load.</li>
<li>Compression tester, feeler gauges, a spark tester or spare plug, a tyre gauge, a clear hose.</li></ul>
<h3>Battery and charging</h3>
<table><tr><th>Test (meter on DC volts, across the battery posts)</th><th>Reading</th><th>Means</th></tr>
<tr><td>Engine off, rested an hour</td><td>12.6 V or more</td><td>Full</td></tr>
<tr><td></td><td>12.4 V</td><td>About 75%</td></tr>
<tr><td></td><td>12.2 V</td><td>About 50%: charge it</td></tr>
<tr><td></td><td>12.0 V or less</td><td>Flat; being left flat ruins it</td></tr>
<tr><td>While cranking</td><td>Stays above about 9.6 V</td><td>Battery healthy</td></tr>
<tr><td></td><td>Drops well below 9.6 V</td><td>Battery weak, or flat</td></tr>
<tr><td>Engine running at fast idle</td><td>13.8 to 14.4 V</td><td>Charging properly</td></tr>
<tr><td></td><td>Same as engine off</td><td>Not charging: belt, alternator, wiring, fuse</td></tr>
<tr><td></td><td>Over 15 V</td><td>Regulator failed: will boil the battery</td></tr></table>
<p>For 24 V systems double every figure.</p>
<h3>Voltage drop: finding bad connections</h3>
<p>A corroded joint can show 12 V with no load and still stop a starter. Test it under load. Put the meter leads on each side of the joint or cable while the circuit is working (cranking, or lights on). A perfect connection reads 0 V. More than about 0.2 V across one connection, or 0.5 V along a whole cable, is a bad joint: clean it to bright metal and tighten.</p>
<ul><li>Positive side: battery positive post to starter terminal, while cranking.</li>
<li>Earth side: battery negative post to engine block, while cranking. Earth straps are the classic hidden fault.</li></ul>
<h3>Is power getting there?</h3>
<ol><li>Test light clip to a good earth. Probe along the circuit from the fuse toward the thing that does not work. Where the light stops, the break is just before it.</li>
<li>If power reaches the part, check its earth: run a jumper from the part's earth to the battery negative. If it now works, the earth was the fault.</li>
<li>Still dead with power and earth: the part has failed.</li></ol>
<h3>Continuity and resistance (power off)</h3>
<ul><li>Meter on ohms or the beeper. A good wire, switch (when on) or fuse reads close to 0 ohms. Open circuit (OL) means broken.</li>
<li>Never measure resistance on a live circuit.</li></ul>
<h3>Engine tests</h3>
<table><tr><th>Test</th><th>How</th><th>Good</th></tr>
<tr><td>Spark (petrol)</td><td>Spare plug on the lead, body earthed to the engine, crank</td><td>A fat blue spark. Thin yellow or none: ignition fault.</td></tr>
<tr><td>Fuel reaching (petrol)</td><td>Smell at the plug hole after cranking, or a wet plug</td><td>Wet with fuel but no start: spark or compression. Dry: fuel.</td></tr>
<tr><td>Fuel reaching (diesel)</td><td>Crack an injector pipe nut a turn while cranking</td><td>Fuel spurts at each pulse. Bubbles: air in the system, bleed it.</td></tr>
<tr><td>Compression (petrol)</td><td>All plugs out, throttle open, gauge in each hole, crank 5 turns</td><td>Typically 9 to 13 bar (130 to 190 psi), all cylinders within about 10% of each other</td></tr>
<tr><td>Compression (diesel)</td><td>Diesel gauge in the injector or glow plug hole</td><td>Typically 20 to 30 bar or more (300 to 450 psi), within 10%</td></tr>
<tr><td>Wet test</td><td>A teaspoon of oil in a low cylinder, test again</td><td>Rises a lot: worn rings. Stays low: valves or head gasket.</td></tr>
<tr><td>Head gasket</td><td>Cold engine, cap off, start</td><td>Steady bubbles in the coolant, milky oil, or white sweet smoke: gasket or cracked head</td></tr></table>
<h3>Other quick tests</h3>
<ul><li><b>Thermostat:</b> hang it in a pot of water with a thermometer. It should start to open at the temperature stamped on it (usually 82 or 88 °C).</li>
<li><b>Glow plugs:</b> each should read about 1 ohm or less to earth, and open circuit means dead.</li>
<li><b>Alternator belt:</b> about 10 mm of give on the longest run under thumb pressure.</li>
<li><b>Leak finding:</b> clean and dry everything, dust with talc or flour, run it. The trail shows.</li>
<li><b>Vacuum or air leaks:</b> listen with a length of hose held to your ear.</li></ul>`,
    scale: { 1: '<p>Alone: carry the multimeter, test light and a jumper wire in every vehicle.</p>', 10: '<p>About 10: two people who can use a multimeter, and a test of every battery once a month.</p>', 70: '<p>Up to 70: a workshop test bench, a battery charging and testing station, and a record of each battery\'s readings.</p>' },
    src: 'Battery Council International state-of-charge table; standard automotive electrical testing practice (Bosch Automotive Handbook); our own words' },

  { id: 'figures', icon: 'calc', t: 'When you do not have the spec: safe general figures',
    k: 'torque general table no spec wheel nuts tyre pressure valve clearance oil capacity dipstick spark plug gap tightening',
    q: 'A maker\'s figure always wins. With none, use the general tightening table for the bolt size and grade, tighten in stages in a criss-cross pattern, and fill fluids by the dipstick or level plug, not by a number. Wheel nuts on cars and utes: firm with a normal wheel brace, about 100 to 140 Nm.',
    body: `
<h3>General tightening torque (dry, coarse metric thread)</h3>
<table><tr><th>Bolt</th><th>Grade 8.8</th><th>Grade 10.9</th><th>Feels like</th></tr>
<tr><td>M6</td><td>10 Nm</td><td>14 Nm</td><td>Wrist only on a small spanner</td></tr>
<tr><td>M8</td><td>25 Nm</td><td>35 Nm</td><td>Firm one-hand pull, 15 cm spanner</td></tr>
<tr><td>M10</td><td>50 Nm</td><td>70 Nm</td><td>Strong one-hand pull, 25 cm spanner</td></tr>
<tr><td>M12</td><td>85 Nm</td><td>120 Nm</td><td>Two hands, 30 cm bar</td></tr>
<tr><td>M14</td><td>135 Nm</td><td>190 Nm</td><td>Body weight on a 40 cm bar</td></tr>
<tr><td>M16</td><td>210 Nm</td><td>295 Nm</td><td>Hard pull on a 60 cm bar</td></tr></table>
<p>Torque is force times length: 20 kg of pull on a spanner 0.5 m long is about 100 Nm. Into aluminium (heads, gearbox cases, sumps) use about two-thirds of the 8.8 figure. Oiled threads need about a quarter less.</p>
<h3>Parts with their own rules</h3>
<ul><li><b>Wheel nuts:</b> cars and utes about 100 to 140 Nm, in a star pattern, rechecked after 50 km. Trucks far more: use the long bar supplied.</li>
<li><b>Spark plugs:</b> 14 mm thread with a washer: finger tight, then half a turn if new, a quarter turn if used. Taper seat: one sixteenth of a turn.</li>
<li><b>Sump plug:</b> about 30 to 40 Nm with a new or annealed washer. Stripped sumps come from overtightening.</li>
<li><b>Oil filter:</b> oil the seal, spin on until the seal touches, then three quarters of a turn by hand.</li>
<li><b>Cylinder head bolts:</b> never guess if any figure can be found. Many modern engines use stretch bolts tightened by angle that cannot be reused. With no information on an old engine: tighten from the centre outward in a spiral, in three even stages.</li></ul>
<h3>Fluids: fill by level, not by number</h3>
<table><tr><th>Fluid</th><th>How to know it is right</th><th>Safe general choice</th></tr>
<tr><td>Engine oil</td><td>Between the dipstick marks, engine off 5 minutes, on level ground. The gap between the marks is usually about 1 litre.</td><td>15W-40 diesel-rated mineral oil</td></tr>
<tr><td>Coolant</td><td>To the mark on the overflow bottle cold; radiator full to the neck</td><td>Clean rain water in an emergency; 30 to 50% glycol coolant when you can, for corrosion and frost</td></tr>
<tr><td>Manual gearbox, transfer case, diff</td><td>Level with the bottom of the filler plug hole. Always undo the filler before the drain.</td><td>Gear oil 80W-90 GL-4 for gearboxes, GL-5 for diffs</td></tr>
<tr><td>Automatic transmission</td><td>Dipstick, engine running and warm, in Park</td><td>The type printed on the dipstick only (Dexron, ATF WS and so on). Wrong fluid ruins it.</td></tr>
<tr><td>Brake fluid</td><td>Between MIN and MAX on the reservoir</td><td>DOT 3 or DOT 4 (they mix). Never oil: it destroys every seal.</td></tr>
<tr><td>Power steering</td><td>Reservoir marks</td><td>ATF in most older systems; check the cap</td></tr></table>
<h3>Other general figures</h3>
<ul><li><b>Tyre pressure:</b> the placard figure. With none: cars 220 to 250 kPa (32 to 36 psi); utes and 4WDs 250 to 280 kPa, up to 350 to 450 kPa at the rear loaded. Off road, soft sand: 110 to 140 kPa (16 to 20 psi), and back up for the road.</li>
<li><b>Spark plug gap:</b> 0.7 to 0.8 mm for older points and early electronic ignition, 1.0 to 1.1 mm for most modern engines. Small engines (mowers, generators): 0.6 to 0.75 mm.</li>
<li><b>Valve clearance</b> (older engines with adjusters, cold): about 0.20 to 0.25 mm inlet, 0.25 to 0.35 mm exhaust. Too loose only rattles; too tight burns valves. If unsure go slightly loose.</li>
<li><b>Two-stroke mix:</b> 50:1 for modern tools (20 mL of oil per litre), 25:1 for old ones (40 mL per litre). If unsure use 40:1: a little smoke is cheap insurance.</li>
<li><b>Battery charging:</b> a charge current of about one tenth of the Ah rating is gentle and safe (10 A for a 100 Ah battery).</li>
<li><b>Chain slack</b> (motorbikes, chain drives): about 25 to 35 mm of up and down movement mid-run.</li></ul>`,
    scale: { 1: '<p>Alone: copy this table inside the lid of your toolbox.</p>', 10: '<p>About 10: one torque wrench (Kinchrome, Norbar, Warren &amp; Brown) kept in its case and wound back to zero after use.</p>', 70: '<p>Up to 70: workshop wall charts of these figures, and every real spec that is found written into that machine\'s logbook.</p>' },
    src: 'ISO 898-1 property classes and standard torque tables from fastener makers (Bossard, Unbrako) for coarse metric threads at about 75% of proof load; NGK plug installation guide; Tyre and Rim Association of Australia; our own words' },

  { id: 'subs', icon: 'gear', t: 'Substitutes and salvage: what swaps for what',
    k: 'substitute improvise salvage swap parts gasket hose belt seal fuel filter wire fuse emergency repair bush fix',
    q: 'Most service parts are standard items shared across makes: bearings, seals, belts, hoses, bulbs, fuses, relays, batteries, filters and fasteners. Match the code or the measurements, not the brand. For the rest there are proven bush repairs that will get a machine home or keep it working for years.',
    body: `
<h3>Parts that interchange freely</h3>
<table><tr><th>Part</th><th>Match on</th><th>Good salvage sources</th></tr>
<tr><td>Bearings and oil seals</td><td>The number, or bore, outside diameter and width in mm</td><td>Any car, trailer hub, washing machine, electric motor, farm machine</td></tr>
<tr><td>Belts</td><td>Length and section</td><td>Cars, mowers, air compressors, workshop machines</td></tr>
<tr><td>Relays</td><td>Pin layout and amps (the diagram is printed on the case)</td><td>Any fuse box: horn, fan and fog light relays are usually the same part</td></tr>
<tr><td>Batteries</td><td>Voltage, then physical fit</td><td>Any vehicle, UPS units, solar systems</td></tr>
<tr><td>Alternators and starters</td><td>Mounting and pulley; any 12 V alternator can be made to charge any 12 V system</td><td>Wrecked cars</td></tr>
<tr><td>Fuel and oil filters</td><td>Thread, seal diameter, height</td><td>An inline universal fuel filter fits any low-pressure line</td></tr>
<tr><td>Electric fuel pumps (low pressure)</td><td>Pressure: carburettor engines need only 20 to 40 kPa</td><td>Any carburettor-era car; a Facet-type universal pump</td></tr>
<tr><td>Wire</td><td>Thickness of the copper</td><td>House flex, extension leads, wrecked car looms, appliance leads</td></tr>
<tr><td>Bolts, nuts, washers</td><td>Size, pitch and grade</td><td>Everything. Sort and keep them all.</td></tr></table>
<h3>Proven bush repairs</h3>
<table><tr><th>Problem</th><th>Repair</th><th>How long it lasts</th></tr>
<tr><td>Blown gasket (water pump, thermostat housing, sump, covers)</td><td>Cut a new one from cereal-box card or cork sheet, coated with grease or sealant. Tap round the flange with a small hammer to mark the outline.</td><td>Years, if not under high pressure. Head gaskets cannot be made this way.</td></tr>
<tr><td>Split radiator hose</td><td>Wrap tightly with self-fusing silicone tape or strips of inner tube, clamp over it, run with the cap loose to lower pressure</td><td>Days to weeks</td></tr>
<tr><td>Leaking radiator core</td><td>Crimp the tube shut with pliers either side of the hole; epoxy putty (JB Weld, Knead It) on a clean dry surface. Ground pepper or an egg white in the coolant is a last resort.</td><td>Crimp and epoxy: years</td></tr>
<tr><td>Holed fuel tank</td><td>Rub a bar of dry soap hard into the hole; epoxy putty over it when you can</td><td>Soap: days. Putty: years.</td></tr>
<tr><td>Broken fan or alternator belt</td><td>A belt from another machine; rope or pantyhose tied tight for the water pump only, driven gently</td><td>Hours</td></tr>
<tr><td>Dead fuel pump (carburettor engine)</td><td>Gravity feed from a small can mounted above the engine</td><td>Indefinitely, with care about fire</td></tr>
<tr><td>Punctured tyre, tubeless</td><td>Plug kit from outside; a tube inside if the hole is large; stitch a sidewall split and fit a tube with a boot of old tyre</td><td>Plug: life of the tyre. Sidewall: slow speed only.</td></tr>
<tr><td>Stripped thread</td><td>Next size up bolt and re-tap; thread insert (Helicoil); a longer bolt with a nut behind</td><td>Permanent</td></tr>
<tr><td>Cracked casing or tank (not hot parts)</td><td>Drill a small hole at each end of the crack to stop it running, clean to bare metal, epoxy putty</td><td>Years</td></tr>
<tr><td>Corroded battery terminal</td><td>Scrape to bright lead, hot water and bicarbonate of soda, grease after tightening</td><td>Permanent</td></tr>
<tr><td>Blown exhaust</td><td>A steel can cut open and wrapped round, held with two hose clamps or fencing wire</td><td>Months</td></tr></table>
<h3>What to strip from any dead machine</h3>
<ul><li>Battery, alternator, starter, relays, fuses, bulbs, the whole wiring loom.</li>
<li>Belts, hoses, clamps, bearings, seals, every nut and bolt.</li>
<li>Wheels and tyres, jack and wheel brace, tool kit, handbook.</li>
<li>Fluids: drain oil, coolant and fuel into labelled sealed drums.</li>
<li>Fuel pump, filters, radiator and fan, wiper motor (a strong 12 V geared motor), seats, glass, sheet steel.</li></ul>
<h3>Never improvise these</h3>
<ul><li class="danger">Brake hoses, brake fluid, steering joints and suspension bolts: only the right part or a proven equal.</li>
<li class="danger">Fuses with wire or foil; fuel hose with water hose near a hot engine; LPG fittings of any kind.</li>
<li class="danger">Anything holding a load over a person: jack stands, lifting chains, tow points.</li></ul>`,
    scale: { 1: '<p>Alone: carry self-fusing tape, epoxy putty, a tyre plug kit, fencing wire, cable ties, hose clamps, spare fuses and a spare belt.</p>', 10: '<p>About 10: a salvage shelf sorted by type, and one person who knows what is on it.</p>', 70: '<p>Up to 70: a salvage yard with dead machines kept whole until needed, a parts store with a written index, and a rule that nothing is scrapped until it has been stripped.</p>' },
    src: 'Our own words; long-standing outback and military field repair practice (Australian Army recovery and field repair notes; US Army TM 9-8000 Principles of Automotive Vehicles, public domain)' }
  ]
});
